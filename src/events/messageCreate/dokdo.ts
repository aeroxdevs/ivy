import type { Client, Message } from "discord.js";
import { Client as Dokdo } from "dokdo";
import { devIds, token } from "@/config/env";
import { resolvePrefix } from "@/services/prefix";
import type { Event } from "@/types/events";

const ALIASES = ["dokdo", "dok", "jsk"];
const handlers = new Map<string, InstanceType<typeof Dokdo>>();

function getHandler(
	client: Client,
	prefix: string,
): InstanceType<typeof Dokdo> {
	let handler = handlers.get(prefix);

	if (!handler) {
		handler = new Dokdo(client, {
			prefix,
			aliases: ALIASES,
			owners: devIds.size > 0 ? [...devIds] : undefined,
			secrets: [token],
		});
		handlers.set(prefix, handler);
	}

	return handler;
}

async function shouldRun(message: Message, prefix: string): Promise<boolean> {
	if (!message.content.startsWith(prefix)) return false;

	const command = message.content
		.slice(prefix.length)
		.trimStart()
		.split(/ +/)[0]
		?.toLowerCase();
	return Boolean(command && ALIASES.includes(command));
}

export default {
	async execute(message, client) {
		if (message.author.bot || !message.guild) return;

		const prefix = await resolvePrefix(message.guildId);
		if (!(await shouldRun(message, prefix))) return;

		await getHandler(client, prefix).run(message);
	},
} satisfies Event<"messageCreate">;
