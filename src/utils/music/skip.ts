import type { ChatInputCommandInteraction, Message } from "discord.js";
import { MessageFlags } from "discord.js";
import { LoopMode, type PlayerStructure } from "hoshimi";
import {
	fail,
	type MusicResult,
	prefixPlayer,
	prefixReply,
	slashPlayer,
	slashReply,
} from "./shared";
import { buildNotice, trackLinkedLabel } from "./ui";

async function skipResult(
	player: PlayerStructure,
	position: number,
): Promise<MusicResult> {
	const current = player.queue.current;
	if (position === 1 && player.loop === LoopMode.Track && current) {
		let requeued = false;
		try {
			await player.queue.unshift(current);
			requeued = true;
			await player.skip();
		} catch {
			if (requeued && player.queue.tracks[0] === current) {
				await player.queue
					.remove((t, index) => index === 0 && t === current)
					.catch(() => {});
			}
			return fail("Could not skip the track.");
		}
		return {
			ok: true,
			components: [
				buildNotice(
					"Skipped",
					`Skipped directly to ${trackLinkedLabel(current)}`,
				),
			],
			flags: MessageFlags.IsComponentsV2,
		};
	}
	if (player.queue.isEmpty()) {
		return fail("There are no more songs in the queue to skip to.");
	}
	if (position < 1 || position > player.queue.size) {
		return fail(`Enter a number from 1 to ${player.queue.size}.`);
	}
	const target = player.queue.tracks[position - 1] ?? player.queue.current;
	await player.skip({ to: position });
	return {
		ok: true,
		components: [
			buildNotice(
				"Skipped",
				target
					? `Skipped directly to ${trackLinkedLabel(target)}`
					: "Skipped the current track.",
			),
		],
		flags: MessageFlags.IsComponentsV2,
	};
}

export async function runSkipPrefix(
	message: Message,
	args: string[],
): Promise<void> {
	const player = await prefixPlayer(message);
	if (!player) return;
	const position = args[0] ? Number(args[0]) : 1;
	if (!Number.isInteger(position)) {
		await message.reply({
			content: `Enter a number from 1 to ${player.queue.size}.`,
		});
		return;
	}
	await prefixReply(message)(await skipResult(player, position));
}

export async function runSkipSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const player = await slashPlayer(interaction);
	if (!player) return;
	const position = interaction.options.getInteger("position") ?? 1;
	await slashReply(interaction)(await skipResult(player, position));
}
