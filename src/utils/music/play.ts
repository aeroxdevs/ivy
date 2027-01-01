import type { ChatInputCommandInteraction, Message } from "discord.js";
import { MessageFlags } from "discord.js";
import { LoadType, type PlayerStructure } from "hoshimi";
import {
	fail,
	type MusicResult,
	prefixMember,
	slashMember,
	voiceError,
} from "./shared";

async function searchResult(
	player: PlayerStructure,
	query: string,
	requester: { id: string; username: string; displayName: string },
): Promise<MusicResult> {
	const result = await player.search({ query, requester });
	if (result.loadType === LoadType.Error) {
		return fail(
			`An error occurred while searching for music: ${result.exception?.message}`,
		);
	}
	if (result.loadType === LoadType.Empty) {
		return fail("No matches found for your search.");
	}
	if (result.loadType === LoadType.Playlist) {
		await player.queue.add(result.tracks);
		return {
			ok: true,
			content: `Added **${result.tracks.length}** tracks from the playlist **${result.playlist?.info.name}** to the queue.`,
		};
	}
	const track = result.tracks[0];
	await player.queue.add(track);
	return { ok: true, content: `Added **${track.info.title}** to the queue.` };
}

async function startPlayer(player: PlayerStructure): Promise<void> {
	if (!player.playing && !player.paused) await player.play();
}

export async function runPlayPrefix(
	message: Message,
	args: string[],
): Promise<void> {
	const member = await prefixMember(message);
	if (!member) return;
	const error = await voiceError(message.client, member);
	if (error) {
		await message.reply({ content: error });
		return;
	}
	const channelId = member.voice.channelId;
	if (!channelId) return;

	const player = message.client.lavalink.playerManager.create({
		guildId: member.guild.id,
		voiceId: channelId,
		textId: message.channelId,
	});
	player.textId = message.channelId;
	if (!player.connected) await player.connect();

	const replyMessage = await message.reply({
		content: "Searching for music...",
	});
	const result = await searchResult(player, args.join(" "), {
		id: message.author.id,
		username: message.author.username,
		displayName: member.displayName,
	});
	await replyMessage.edit({ content: result.content });
	if (result.ok) await startPlayer(player);
}

export async function runPlaySlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const member = await slashMember(interaction);
	if (!member) return;
	const error = await voiceError(interaction.client, member);
	if (error) {
		await interaction.reply({
			content: error,
			flags: MessageFlags.Ephemeral,
		});
		return;
	}
	const channelId = member.voice.channelId;
	if (!channelId) return;

	await interaction.deferReply();

	const player = interaction.client.lavalink.playerManager.create({
		guildId: member.guild.id,
		voiceId: channelId,
		textId: interaction.channelId ?? undefined,
	});
	if (interaction.channelId) player.textId = interaction.channelId;
	if (!player.connected) await player.connect();

	const result = await searchResult(
		player,
		interaction.options.getString("query", true),
		{
			id: interaction.user.id,
			username: interaction.user.username,
			displayName: member.displayName,
		},
	);
	await interaction.editReply({ content: result.content });
	if (result.ok) await startPlayer(player);
}
