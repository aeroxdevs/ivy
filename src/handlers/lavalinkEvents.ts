import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import type { Client } from "discord.js";
import { EventNames } from "hoshimi";
import logger from "@/utils/core/logger";

interface LoadError {
	file: string;
	reason: string;
}

export default async (client: Client, rootDir: string): Promise<number> => {
	const baseDir = path.join(rootDir, "lavalinkEvents");

	if (!fs.existsSync(baseDir)) {
		logger.warn("No Lavalink events found");
		return 0;
	}

	const eventTypes = fs
		.readdirSync(baseDir)
		.filter((f) => fs.statSync(path.join(baseDir, f)).isDirectory());

	let total = 0;
	let loaded = 0;
	const folderErrors: string[] = [];
	const errors: LoadError[] = [];

	await Promise.all(
		eventTypes.map(async (type) => {
			const eventKey = (
				Object.keys(EventNames) as Array<keyof typeof EventNames>
			).find((key) => key === type.charAt(0).toUpperCase() + type.slice(1));

			if (!eventKey) {
				folderErrors.push(type);
				return;
			}

			const eventName = EventNames[eventKey];
			const eventDir = path.join(baseDir, type);
			const files = fs
				.readdirSync(eventDir)
				.filter((f) => /\.(ts|js)$/.test(f));
			total += files.length;

			await Promise.all(
				files.map(async (file) => {
					const fileName = `${type}/${file}`;
					try {
						const modulePath = pathToFileURL(path.join(eventDir, file)).href;
						const { default: event } = (await import(modulePath)) as {
							default: { once?: boolean; execute: (...args: any[]) => any };
						};

						if (typeof event?.execute !== "function") {
							errors.push({
								file: fileName,
								reason: "Invalid export (missing execute)",
							});
							return;
						}

						const handler = (...args: unknown[]) => {
							void Promise.resolve()
								.then(() => event.execute(client, ...args))
								.catch((error) => {
									logger.error("Lavalink event handler failed", {
										event: eventName,
										file: fileName,
										message:
											error instanceof Error ? error.message : "Unknown error",
										at:
											error instanceof Error
												? (error.stack
														?.split("\n")[1]
														?.match(/([^/]+:\d+:\d+)/)?.[1] ?? "unknown")
												: "unknown",
									});
								});
						};

						const emitter = client.lavalink as unknown as {
							on: (
								event: string,
								handler: (...args: unknown[]) => void,
							) => void;
							once: (
								event: string,
								handler: (...args: unknown[]) => void,
							) => void;
						};

						if (event.once) emitter.once(eventName, handler);
						else emitter.on(eventName, handler);
						loaded++;
					} catch (error) {
						errors.push({
							file: fileName,
							reason: error instanceof Error ? error.message : "Unknown error",
						});
					}
				}),
			);
		}),
	);

	const summary = `${loaded}/${total} Lavalink ${total === 1 ? "event" : "events"} loaded`;

	if (total === 0) {
		logger.warn("No Lavalink events found");
	} else if (loaded === 0) {
		logger.error(summary);
	} else if (loaded === total) {
		logger.success(summary);
	} else {
		logger.warn(summary);
	}

	folderErrors.forEach((type) => {
		logger.warn("Unknown Lavalink event type", { eventType: type });
	});

	errors.forEach(({ file, reason }) => {
		logger.warn("Failed to load Lavalink event", {
			eventType: file.split("/")[0],
			file,
			reason,
		});
	});

	return loaded;
};
