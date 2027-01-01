import {
	ChannelType,
	type Client,
	type GuildMember,
	PermissionFlagsBits,
	type VoiceState,
} from "discord.js";

type CheckResult = { success: boolean; message?: string };

const fail = (message: string): CheckResult => ({ success: false, message });

export async function checkVoiceChannel(
	user: GuildMember,
): Promise<CheckResult> {
	const voiceChannel = user.voice.channel;
	if (!voiceChannel) {
		return fail("You need to be in a voice channel to use this command.");
	}

	const botChannel = user.guild.members.me?.voice.channel;
	if (botChannel && botChannel.id !== voiceChannel.id) {
		return fail(
			`You need to join the same voice channel (<#${botChannel.id}>) as the bot to use this command.`,
		);
	}

	return { success: true };
}

export async function checkBotPermissions(
	_client: Client,
	user: GuildMember,
): Promise<CheckResult> {
	const channel = user.voice.channel;
	if (!channel) {
		return fail("You need to be in a voice channel to use this command.");
	}

	const me = user.guild.members.me ?? (await user.guild.members.fetchMe());
	const permissions = channel.permissionsFor(me);
	const alreadyThere = me.voice.channelId === channel.id;

	if (me.isCommunicationDisabled()) {
		return fail("I'm timed out in this server.");
	}
	if (!permissions.has(PermissionFlagsBits.ViewChannel)) {
		return fail("I can't see your voice channel.");
	}
	if (!permissions.has(PermissionFlagsBits.Connect)) {
		return fail("I need the **Connect** permission in your channel.");
	}
	if (
		!alreadyThere &&
		channel.full &&
		!permissions.has(PermissionFlagsBits.MoveMembers)
	) {
		return fail("Your voice channel is full.");
	}
	if (alreadyThere && me.voice.serverMute) {
		return fail("I'm server muted. Please unmute me.");
	}

	if (channel.type === ChannelType.GuildStageVoice) {
		const isSpeaker = alreadyThere && !me.voice.suppress;
		if (!isSpeaker && !permissions.has(PermissionFlagsBits.MuteMembers)) {
			return fail(
				"I can't speak on this stage. Invite me to speak, or give me the **Mute Members** permission there.",
			);
		}
	} else if (!permissions.has(PermissionFlagsBits.Speak)) {
		return fail("I need the **Speak** permission in your channel.");
	}

	return { success: true };
}

export async function checkVoice(
	client: Client,
	user: GuildMember,
): Promise<CheckResult> {
	const channelCheck = await checkVoiceChannel(user);
	if (!channelCheck.success) return channelCheck;
	return checkBotPermissions(client, user);
}

export async function ensureBotCanSpeak(
	client: Client,
	guildId: string,
): Promise<CheckResult> {
	const guild = client.guilds.cache.get(guildId);
	if (!guild) return fail("I couldn't find the server.");
	const me =
		guild.members.me ?? (await guild.members.fetchMe().catch(() => null));
	if (!me) return fail("I couldn't find my member in this server.");

	const channel = me.voice.channel;
	if (!channel) return fail("I'm not connected to a voice channel.");

	if (channel.type === ChannelType.GuildStageVoice) {
		if (me.voice.suppress) {
			const permissions = channel.permissionsFor(me);
			if (!permissions?.has(PermissionFlagsBits.MuteMembers)) {
				return fail(
					"I can't speak on this stage. Invite me to speak or give me the **Mute Members** permission.",
				);
			}
			try {
				await me.voice.setSuppressed(false);
			} catch {
				return fail("I couldn't promote myself to speaker on this stage.");
			}
		}
		return { success: true };
	}

	if (me.voice.serverMute) {
		return fail("I'm server muted and can't speak.");
	}
	const permissions = channel.permissionsFor(me);
	if (!permissions?.has(PermissionFlagsBits.Speak)) {
		return fail("I need the **Speak** permission in your voice channel.");
	}
	return { success: true };
}

export async function unsuppressOnStage(state: VoiceState): Promise<void> {
	if (state.channel?.type !== ChannelType.GuildStageVoice) return;
	if (!state.suppress) return;
	if (
		!state.channel
			.permissionsFor(state.client.user)
			?.has(PermissionFlagsBits.MuteMembers)
	)
		return;
	await state.setSuppressed(false);
}
