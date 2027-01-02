import type {
	ActionRowBuilder,
	ButtonBuilder,
	ChatInputCommandInteraction,
	Client,
	ContainerBuilder,
	Guild,
	Message,
} from "discord.js";
import { GuildMember, MessageFlags } from "discord.js";
import type { PlayerStructure } from "hoshimi";
import { checkVoice } from "@/utils/core/voice";

export type MusicPayload = {
	components?: (ContainerBuilder | ActionRowBuilder<ButtonBuilder>)[];
	flags?: MessageFlags.IsComponentsV2;
};

export type MusicResult =
	({ ok: true } & MusicPayload) | { ok: false; content: string };

export const fail = (content: string): MusicResult => ({
	ok: false,
	content,
});

export function toReply(
	result: MusicResult,
): MusicPayload | { content: string } {
	if (!result.ok) return { content: result.content };
	return {
		components: result.components,
		flags: result.flags,
	};
}

export function prefixReply(message: Message) {
	return async (result: MusicResult): Promise<void> => {
		await message.reply(toReply(result));
	};
}

export function slashReply(interaction: ChatInputCommandInteraction) {
	return async (result: MusicResult): Promise<void> => {
		if (result.ok) {
			await interaction.reply(toReply(result));
			return;
		}
		await interaction.reply({
			content: result.content,
			flags: MessageFlags.Ephemeral,
		});
	};
}

export function formatDuration(ms: number): string {
	const totalSeconds = Math.floor(ms / 1000);
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = totalSeconds % 60;

	const parts: string[] = [];
	if (hours > 0) parts.push(`${hours}h`);
	if (minutes > 0 || hours > 0) parts.push(`${minutes}m`);
	parts.push(`${seconds}s`);

	return parts.join(" ");
}


export async function prefixMember(
	message: Message,
): Promise<GuildMember | null> {
	if (message.member) return message.member;
	await message.reply({
		content: "You need to be in a server to use this command.",
	});
	return null;
}

export async function slashMember(
	interaction: ChatInputCommandInteraction,
): Promise<GuildMember | null> {
	if (!interaction.guild || !interaction.member) {
		await interaction.reply({
			content: "This command can only be used in servers.",
			flags: MessageFlags.Ephemeral,
		});
		return null;
	}
	return interaction.member as GuildMember;
}

export async function voiceError(
	client: Client,
	member: GuildMember,
): Promise<string | null> {
	const voiceCheck = await checkVoice(client, member);
	if (!voiceCheck.success) {
		return voiceCheck.message ?? "You cannot use this command.";
	}
	if (!member.voice.channelId) {
		return "You need to be in a voice channel to use this command.";
	}
	return null;
}

type PlayerGuard =
	{ ok: true; player: PlayerStructure } | { ok: false; content: string };

export async function requirePlayer(
	client: Client,
	member: GuildMember,
): Promise<PlayerGuard> {
	const error = await voiceError(client, member);
	if (error) return { ok: false, content: error };
	const player = client.lavalink.playerManager.get(member.guild.id);
	if (!player?.queue.current) {
		return { ok: false, content: "There is no music playing in this server." };
	}
	return { ok: true, player };
}

export async function prefixPlayer(
	message: Message,
): Promise<PlayerStructure | null> {
	const member = await prefixMember(message);
	if (!member) return null;
	const result = await requirePlayer(message.client, member);
	if (!result.ok) {
		await message.reply({ content: result.content });
		return null;
	}
	return result.player;
}

export async function slashPlayer(
	interaction: ChatInputCommandInteraction,
): Promise<PlayerStructure | null> {
	const member = await slashMember(interaction);
	if (!member) return null;
	const result = await requirePlayer(interaction.client, member);
	if (!result.ok) {
		await interaction.reply({
			content: result.content,
			flags: MessageFlags.Ephemeral,
		});
		return null;
	}
	return result.player;
}

interface MusicInteractionLike {
	guild: Guild | null;
	member?: unknown;
	user: { id: string };
	reply: (options: {
		content: string;
		flags: MessageFlags.Ephemeral;
	}) => Promise<unknown>;
}

/** Guards music component/modal handlers with same-voice access and an active player. */
export async function requireMusicInteraction(
	interaction: MusicInteractionLike,
	client: Client,
): Promise<PlayerStructure | null> {
	if (!interaction.guild) {
		await interaction.reply({
			content: "This can only be used in a server.",
			flags: MessageFlags.Ephemeral,
		});
		return null;
	}
	const member =
		interaction.member instanceof GuildMember
			? interaction.member
			: (interaction.guild.members.cache.get(interaction.user.id) ??
				(await interaction.guild.members
					.fetch(interaction.user.id)
					.catch(() => null)));
	if (!member) {
		await interaction.reply({
			content: "This can only be used in a server.",
			flags: MessageFlags.Ephemeral,
		});
		return null;
	}
	const result = await requirePlayer(client, member);
	if (!result.ok) {
		await interaction.reply({
			content: result.content,
			flags: MessageFlags.Ephemeral,
		});
		return null;
	}
	return result.player;
}
