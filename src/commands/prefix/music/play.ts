import { LoadType } from "hoshimi";
import type { PrefixCommand } from "@/types/commands";
import { checkVoice } from "@/utils/voice";

export default {
	async execute(message, args, client) {
		const member = message.member;
		if (!member) {
			await message.reply({
				content: "You need to be in a server to use this command.",
			});
			return;
		}

		const voiceCheck = await checkVoice(client, member);
		if (!voiceCheck.success) {
			await message.reply({
				content: voiceCheck.message ?? "You cannot use this command.",
			});
			return;
		}
		if (!member.voice.channelId) return;

		const player = client.lavalink.playerManager.create({
			guildId: member.guild.id,
			voiceId: member.voice.channelId,
		});
		if (!player.connected) await player.connect();

		const replyMessage = await message.reply({
			content: "Searching for music...",
		});

		const searchResult = await player.search({
			query: args.join(" "),
			requester: {
				id: message.author.id,
				username: message.author.username,
				displayName: message.member.displayName,
			},
		});
		if (searchResult.loadType === LoadType.Error) {
			await replyMessage.edit({
				content: `An error occurred while searching for music: ${searchResult.exception?.message}`,
			});
			return;
		}
		if (searchResult.loadType === LoadType.Empty) {
			await replyMessage.edit({
				content: "No matches found for your search.",
			});
			return;
		}
		if (searchResult.loadType === LoadType.Track) {
			player.queue.add(searchResult.tracks[0]);
			await replyMessage.edit({
				content: `Added **${searchResult.tracks[0].info.title}** to the queue.`,
			});
		} else if (searchResult.loadType === LoadType.Playlist) {
			player.queue.add(searchResult.tracks);
			await replyMessage.edit({
				content: `Added **${searchResult.tracks.length}** tracks from the playlist **${searchResult.playlist?.info.name}** to the queue.`,
			});
		} else if (searchResult.loadType === LoadType.Search) {
			player.queue.add(searchResult.tracks[0]);
			await replyMessage.edit({
				content: `Added **${searchResult.tracks[0].info.title}** to the queue.`,
			});
		}

		if (!player.playing && !player.paused) {
			await player.play();
		}
	},
} satisfies PrefixCommand;
