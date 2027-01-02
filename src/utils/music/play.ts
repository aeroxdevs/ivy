import type { ChatInputCommandInteraction, Message } from "discord.js";
import { MessageFlags } from "discord.js";
import { LoadType, type PlayerStructure, SearchSources } from "hoshimi";
import {
	fail,
	type MusicPayload,
	type MusicResult,
	prefixMember,
	slashMember,
	voiceError,
} from "./shared";
import {
	buildAddedTrack,
	buildNotice,
	buildPlaylistCard,
	buildSearchingPlaylist,
	buildSearchingTrack,
} from "./ui";

function isPlaylistQuery(query: string): boolean {
	return /(?:[?&]list=|\/(?:playlist|playlists|album|albums|sets)\/|^spotify:playlist:)/i.test(
		query,
	);
}

async function searchResult(
	player: PlayerStructure,
	query: string,
	requester: { id: string; username: string; displayName: string },
): Promise<MusicResult> {
	let result = await player.search({
		query,
		source: SearchSources.Spotify,
		requester,
	});
	if (
		(result.loadType === LoadType.Error ||
			result.loadType === LoadType.Empty) &&
		!/^https?:\/\//i.test(query.trim())
	) {
		result = await player.search({ query, requester });
	}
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
			components: [buildPlaylistCard(result.tracks)],
			flags: MessageFlags.IsComponentsV2,
		};
	}
	const track = result.tracks[0];
	await player.queue.add(track);
	const position = player.queue.size;
	return {
		ok: true,
		components: [buildAddedTrack(track, position)],
		flags: MessageFlags.IsComponentsV2,
	};
}

async function startPlayer(player: PlayerStructure): Promise<void> {
	if (!player.playing && !player.paused) await player.play();
}

function resultPayload(result: MusicResult): MusicPayload {
	return result.ok
		? { components: result.components, flags: result.flags }
		: {
				components: [buildNotice("Play", result.content)],
				flags: MessageFlags.IsComponentsV2,
			};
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

	const query = args.join(" ");
	const searching = isPlaylistQuery(query)
		? buildSearchingPlaylist()
		: buildSearchingTrack();
	const replyMessage = await message.reply({
		components: [searching],
		flags: MessageFlags.IsComponentsV2,
	});
	const result = await searchResult(player, query, {
		id: message.author.id,
		username: message.author.username,
		displayName: member.displayName,
	});
	await replyMessage.edit(resultPayload(result));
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
	await interaction.editReply(resultPayload(result));
	if (result.ok) await startPlayer(player);
}
