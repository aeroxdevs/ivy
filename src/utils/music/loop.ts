import type { ChatInputCommandInteraction, Message } from "discord.js";
import { Colors, type ContainerBuilder, MessageFlags } from "discord.js";
import { LoopMode, type PlayerStructure } from "hoshimi";
import {
	ActionRow,
	baseContainer,
	secondaryButton,
	successButton,
	TextDisplay,
} from "@/utils/core/components";
import {
	type MusicResult,
	prefixPlayer,
	prefixReply,
	slashPlayer,
	slashReply,
} from "./shared";

export type LoopKey = "off" | "track" | "queue";

export const LOOP_BUTTON_BASE = "loop";

export const LOOP_MODES: { key: LoopKey; label: string; mode: LoopMode }[] = [
	{ key: "off", label: "Off", mode: LoopMode.Off },
	{ key: "track", label: "Track", mode: LoopMode.Track },
	{ key: "queue", label: "Queue", mode: LoopMode.Queue },
];

export function loopModeFromKey(key: string): LoopMode | null {
	return LOOP_MODES.find((entry) => entry.key === key)?.mode ?? null;
}

export function loopKeyFromMode(mode: LoopMode): LoopKey {
	return LOOP_MODES.find((entry) => entry.mode === mode)?.key ?? "off";
}

export function buildLoopContainer(
	activeMode: LoopMode,
	ownerId?: string,
): ContainerBuilder {
	const activeKey = loopKeyFromMode(activeMode);
	const activeLabel =
		LOOP_MODES.find(({ key }) => key === activeKey)?.label ?? "Off";

	return baseContainer(
		[
			TextDisplay(`Loop mode: **${activeLabel}**`),
			ActionRow(
				LOOP_MODES.map(({ key, label }) => {
					const baseId = `${LOOP_BUTTON_BASE}:set:${key}`;
					const customId = ownerId ? `${baseId}:${ownerId}` : baseId;
					return key === activeKey
						? successButton(label, customId, true)
						: secondaryButton(label, customId);
				}),
			),
		],
		Colors.White,
	);
}

function loopResult(player: PlayerStructure, ownerId: string): MusicResult {
	return {
		ok: true,
		components: [buildLoopContainer(player.loop, ownerId)],
		flags: MessageFlags.IsComponentsV2,
	};
}

export async function runLoopPrefix(message: Message): Promise<void> {
	const player = await prefixPlayer(message);
	if (!player) return;
	await prefixReply(message)(loopResult(player, message.author.id));
}

export async function runLoopSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const player = await slashPlayer(interaction);
	if (!player) return;
	await slashReply(interaction)(loopResult(player, interaction.user.id));
}
