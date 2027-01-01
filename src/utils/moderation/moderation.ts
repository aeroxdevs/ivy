import {
	type ChatInputCommandInteraction,
	type Client,
	type ContainerBuilder,
	EmbedBuilder,
	escapeMarkdown,
	type Guild,
	type GuildMember,
	type GuildTextBasedChannel,
	type Message,
	MessageFlags,
	PermissionFlagsBits,
	type Role,
	type User,
} from "discord.js";
import { baseContainer, TextDisplay } from "@/utils/core/components";
import { UTILITY_COLOR } from "@/utils/utility/utility";

export type ModerationAction =
	"ban" | "unban" | "kick" | "softban" | "mute" | "unmute";

interface ModerationTarget {
	user: User;
	member: GuildMember | null;
}

const ERROR_MESSAGES = {
	guildOnly: "This command can only be used in servers.",
	userNotFound: "User not found.",
	memberNotFound: "Member not found in this server.",
	permission: "You do not have permission to moderate members.",
	botPermission: "I do not have permission to moderate members.",
	hierarchy: "I cannot moderate this member because of role hierarchy.",
	self: "You cannot moderate yourself.",
	owner: "I cannot moderate the server owner.",
	invalidTime: "Use a time like `10m`, `1h`, or `1d`. Maximum is 28 days.",
	notBanned: "This user is not banned.",
	failed: "Could not moderate this user.",
	invalidAmount: "Enter a number between `1` and `100`.",
	noMessages:
		"No deletable messages found (messages older than 14 days cannot be bulk deleted).",
	invalidSlowmode:
		"Use `0`, `off`, or a time like `10s`, `5m`, or `1h`. Maximum is 6 hours.",
	channelUnsupported: "This command cannot be used in this channel type.",
	nickTooLong: "Nickname must be 32 characters or fewer.",
	roleNotFound: "Role not found.",
	roleEveryone: "You cannot modify the `@everyone` role.",
	roleManaged: "I cannot assign or remove a managed integration role.",
	roleHierarchy: "I cannot manage this role because of role hierarchy.",
} as const;

type ErrorKey = keyof typeof ERROR_MESSAGES;

type ModerationResult = { ok: true; user: User } | { ok: false; key: ErrorKey };

const SUCCESS_MESSAGES: Record<
	ModerationAction,
	(user: string, id: string, time: string) => string
> = {
	ban: (user, id) => `-# **${user}** (\`${id}\`) has been banned.`,
	unban: (user, id) => `-# **${user}** (\`${id}\`) has been unbanned.`,
	kick: (user, id) => `-# **${user}** (\`${id}\`) has been kicked.`,
	softban: (user, id) => `-# **${user}** (\`${id}\`) has been softbanned.`,
	mute: (user, id, time) =>
		`-# **${user}** (\`${id}\`) has been muted for **${time}**.`,
	unmute: (user, id) => `-# **${user}** (\`${id}\`) has been unmuted.`,
};

const PERMISSION_FLAGS: Record<ModerationAction, bigint> = {
	ban: PermissionFlagsBits.BanMembers,
	unban: PermissionFlagsBits.BanMembers,
	kick: PermissionFlagsBits.KickMembers,
	softban: PermissionFlagsBits.BanMembers,
	mute: PermissionFlagsBits.ModerateMembers,
	unmute: PermissionFlagsBits.ModerateMembers,
};

const MENTION_OR_ID = /^(?:<@!?)?(\d{15,20})>?$/;
const ROLE_MENTION_OR_ID = /^(?:<@&)?(\d{15,20})>?$/;
const MAX_TIMEOUT = 28 * 24 * 60 * 60 * 1000;
const MAX_SLOWMODE_SECONDS = 6 * 60 * 60;
const TIMEOUT_UNITS: Record<string, number> = {
	s: 1000,
	m: 60 * 1000,
	h: 60 * 60 * 1000,
	d: 24 * 60 * 60 * 1000,
};

export type ChannelToggleAction = "lock" | "unlock" | "hide" | "unhide";

function okContainer(text: string): ContainerBuilder {
	return baseContainer([TextDisplay(text)], UTILITY_COLOR);
}

function checkMemberHierarchy(
	guild: Guild,
	actor: GuildMember,
	me: GuildMember,
	member: GuildMember,
): ErrorKey | null {
	if (member.id === guild.ownerId) return "owner";
	if (member.id === actor.id) return "self";
	if (
		member.id === me.id ||
		member.roles.highest.position >= me.roles.highest.position
	) {
		return "hierarchy";
	}
	if (
		actor.id !== guild.ownerId &&
		member.roles.highest.position >= actor.roles.highest.position
	) {
		return "hierarchy";
	}
	return null;
}

function checkRoleHierarchy(
	guild: Guild,
	actor: GuildMember,
	me: GuildMember,
	role: Role,
): ErrorKey | null {
	if (role.id === guild.id) return "roleEveryone";
	if (role.managed) return "roleManaged";
	if (role.position >= me.roles.highest.position) {
		return "roleHierarchy";
	}
	if (
		actor.id !== guild.ownerId &&
		role.position >= actor.roles.highest.position
	) {
		return "roleHierarchy";
	}
	return null;
}

async function checkActorAndBotInChannel(
	guild: Guild,
	actor: GuildMember | null,
	channel: unknown,
	flag: bigint,
): Promise<
	| { ok: true; actor: GuildMember; me: GuildMember }
	| { ok: false; key: ErrorKey }
> {
	if (!actor) return { ok: false, key: "permission" };

	const permissionsFor =
		channel &&
		typeof channel === "object" &&
		"permissionsFor" in channel &&
		typeof channel.permissionsFor === "function"
			? (channel.permissionsFor as (
					member: GuildMember,
				) => { has: (bit: bigint) => boolean } | null)
			: null;

	const actorPerms = permissionsFor
		? permissionsFor.call(channel, actor)
		: actor.permissions;
	if (!actorPerms?.has(flag)) {
		return { ok: false, key: "permission" };
	}

	const me =
		guild.members.me ?? (await guild.members.fetchMe().catch(() => null));
	if (!me) return { ok: false, key: "botPermission" };

	const botPerms = permissionsFor
		? permissionsFor.call(channel, me)
		: me.permissions;
	if (!botPerms?.has(flag)) {
		return { ok: false, key: "botPermission" };
	}

	return { ok: true, actor, me };
}

// Track prior explicit @everyone allows across separate tsup bundles.
const overwriteCacheStore = globalThis as typeof globalThis & {
	__ivyPriorEveryoneAllows?: Map<string, true>;
};
overwriteCacheStore.__ivyPriorEveryoneAllows ??= new Map();
const priorEveryoneAllows = overwriteCacheStore.__ivyPriorEveryoneAllows;

async function checkActorAndBot(
	guild: Guild,
	actor: GuildMember | null,
	flag: bigint,
): Promise<
	| { ok: true; actor: GuildMember; me: GuildMember }
	| { ok: false; key: ErrorKey }
> {
	if (!actor?.permissions.has(flag)) {
		return { ok: false, key: "permission" };
	}
	const me =
		guild.members.me ?? (await guild.members.fetchMe().catch(() => null));
	if (!me?.permissions.has(flag)) {
		return { ok: false, key: "botPermission" };
	}
	return { ok: true, actor, me };
}

export function parseSlowmode(input: string): number | null {
	const text = input.trim().toLowerCase();
	if (!text) return null;
	if (text === "0" || text === "off" || text === "none") return 0;

	const ms = parseTimeout(text);
	if (ms === null) return null;
	const seconds = Math.floor(ms / 1000);
	return seconds >= 0 && seconds <= MAX_SLOWMODE_SECONDS ? seconds : null;
}

function errorEmbed(key: ErrorKey): EmbedBuilder {
	return new EmbedBuilder().setColor("Red").setDescription(ERROR_MESSAGES[key]);
}

export function parseTimeout(input: string): number | null {
	const text = input.trim().toLowerCase();
	if (!text) return null;

	if (/^\d+$/.test(text)) {
		const seconds = Number(text) * 1000;
		return seconds > 0 && seconds <= MAX_TIMEOUT ? seconds : null;
	}

	const matches = [...text.matchAll(/(\d+)([smhd])/g)];
	if (
		matches.length === 0 ||
		matches.map((match) => match[0]).join("") !== text
	)
		return null;

	const total = matches.reduce(
		(sum, match) => sum + Number(match[1]) * TIMEOUT_UNITS[match[2]],
		0,
	);
	return total > 0 && total <= MAX_TIMEOUT ? total : null;
}

interface ModerationMessageOptions {
	time?: string;
	reason?: string;
}

function buildModerationContainer(
	action: ModerationAction,
	user: User,
	options: ModerationMessageOptions = {},
): ContainerBuilder {
	const lines = [
		SUCCESS_MESSAGES[action](
			escapeMarkdown(user.username),
			user.id,
			options.time ?? "",
		),
	];

	if (options.reason) {
		lines.push(`-# **Reason:** ${options.reason}`);
	}

	return baseContainer([TextDisplay(lines.join("\n"))], UTILITY_COLOR);
}

async function fetchMember(
	guild: Guild,
	userId: string,
): Promise<GuildMember | null> {
	return guild.members.fetch(userId).catch(() => null);
}

async function resolveTarget(
	client: Client,
	guild: Guild,
	query: string | User,
): Promise<ModerationTarget | null> {
	if (typeof query !== "string") {
		return { user: query, member: await fetchMember(guild, query.id) };
	}

	const id = query.trim().match(MENTION_OR_ID)?.[1];
	if (!id) return null;

	const user = await client.users.fetch(id).catch(() => null);
	if (!user) return null;

	return { user, member: await fetchMember(guild, id) };
}

async function performModeration(
	guild: Guild,
	actor: GuildMember | null,
	action: ModerationAction,
	target: ModerationTarget,
	timeoutInput?: string,
	reason?: string,
): Promise<ModerationResult> {
	if (!actor) return { ok: false, key: "permission" };

	const cleanReason = reason?.trim() || undefined;

	const flag = PERMISSION_FLAGS[action];
	const perms = await checkActorAndBot(guild, actor, flag);
	if (!perms.ok) return perms;
	const { me } = perms;

	const { user, member } = target;

	if (action === "unban") {
		const banned = await guild.bans.fetch(user.id).catch(() => null);
		if (!banned) return { ok: false, key: "notBanned" };

		const removed = await guild.bans
			.remove(user.id)
			.then(() => true)
			.catch(() => false);
		return removed ? { ok: true, user } : { ok: false, key: "failed" };
	}

	if (!member) return { ok: false, key: "memberNotFound" };

	const hierarchyError = checkMemberHierarchy(guild, perms.actor, me, member);
	if (hierarchyError) return { ok: false, key: hierarchyError };

	if (action === "mute") {
		const duration = timeoutInput ? parseTimeout(timeoutInput) : null;
		if (!duration) return { ok: false, key: "invalidTime" };

		const auditReason = `Muted by ${actor.user.username} (${actor.id}) for ${timeoutInput?.trim() ?? ""} | Reason: ${cleanReason ?? "None"}`;
		const muted = await member
			.timeout(duration, auditReason)
			.then(() => true)
			.catch(() => false);
		return muted ? { ok: true, user } : { ok: false, key: "failed" };
	}

	if (action === "unmute") {
		const unmuted = await member
			.timeout(null)
			.then(() => true)
			.catch(() => false);
		return unmuted ? { ok: true, user } : { ok: false, key: "failed" };
	}

	if (action === "kick") {
		const kicked = await member
			.kick()
			.then(() => true)
			.catch(() => false);
		return kicked ? { ok: true, user } : { ok: false, key: "failed" };
	}

	if (action === "softban") {
		// Discord deletes messages from the last 7 days for a ban.
		const softbanned = await guild.members
			.ban(user.id, { deleteMessageSeconds: 604800 })
			.then(() => true)
			.catch(() => false);
		if (!softbanned) return { ok: false, key: "failed" };

		const removed = await guild.bans
			.remove(user.id)
			.then(() => true)
			.catch(() => false);
		return removed ? { ok: true, user } : { ok: false, key: "failed" };
	}

	const auditReason = `Banned by ${actor.user.username} (${actor.id}) | Reason: ${cleanReason ?? "None"}`;
	const banned = await guild.members
		.ban(user.id, { reason: auditReason })
		.then(() => true)
		.catch(() => false);
	return banned ? { ok: true, user } : { ok: false, key: "failed" };
}

export async function runModerationPrefix(
	action: ModerationAction,
	message: Message,
	args: string[],
): Promise<void> {
	if (!message.guild) return;

	const target = await resolveTarget(
		message.client,
		message.guild,
		args[0] ?? "",
	);

	if (!target) {
		await message.reply({
			embeds: [errorEmbed("userNotFound")],
		});
		return;
	}

	const timeoutInput = action === "mute" ? args[1]?.trim() : undefined;
	const reason =
		action === "ban"
			? args.slice(1).join(" ").trim()
			: action === "mute"
				? args.slice(2).join(" ").trim()
				: "";

	const result = await performModeration(
		message.guild,
		message.member,
		action,
		target,
		timeoutInput,
		reason,
	);

	if (!result.ok) {
		await message.reply({ embeds: [errorEmbed(result.key)] });
		return;
	}

	await message.reply({
		components: [
			buildModerationContainer(action, result.user, {
				time: timeoutInput,
				reason,
			}),
		],
		flags: MessageFlags.IsComponentsV2,
	});
}

export async function runModerationSlash(
	action: ModerationAction,
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	if (!interaction.guild) {
		await interaction.reply({
			embeds: [errorEmbed("guildOnly")],
		});
		return;
	}

	const query =
		action === "unban"
			? interaction.options.getString("user", true)
			: interaction.options.getUser("user", true);
	const target = await resolveTarget(
		interaction.client,
		interaction.guild,
		query,
	);

	if (!target) {
		await interaction.reply({
			embeds: [errorEmbed("userNotFound")],
		});
		return;
	}

	const timeoutInput =
		action === "mute"
			? interaction.options.getString("time", true).trim()
			: undefined;
	const reason =
		action === "ban" || action === "mute"
			? (interaction.options.getString("reason") ?? "").trim()
			: "";

	const actor = await fetchMember(interaction.guild, interaction.user.id);
	const result = await performModeration(
		interaction.guild,
		actor,
		action,
		target,
		timeoutInput,
		reason,
	);

	if (!result.ok) {
		await interaction.reply({ embeds: [errorEmbed(result.key)] });
		return;
	}

	await interaction.reply({
		components: [
			buildModerationContainer(action, result.user, {
				time: timeoutInput,
				reason,
			}),
		],
		flags: MessageFlags.IsComponentsV2,
	});
}

const CHANNEL_TOGGLE_CONFIG: Record<
	ChannelToggleAction,
	{
		overwrite: "SendMessages" | "ViewChannel";
		value: false | null;
		text: string;
	}
> = {
	lock: {
		overwrite: "SendMessages",
		value: false,
		text: "-# Channel locked for `@everyone`.",
	},
	unlock: {
		overwrite: "SendMessages",
		value: null,
		text: "-# Channel unlocked for `@everyone`.",
	},
	hide: {
		overwrite: "ViewChannel",
		value: false,
		text: "-# Channel hidden from `@everyone`.",
	},
	unhide: {
		overwrite: "ViewChannel",
		value: null,
		text: "-# Channel unhidden for `@everyone`.",
	},
};

async function performPurge(
	guild: Guild,
	actor: GuildMember | null,
	channel: GuildTextBasedChannel,
	amount: number,
	targetUserId?: string,
	beforeMessageId?: string,
): Promise<{ ok: true; count: number } | { ok: false; key: ErrorKey }> {
	const perms = await checkActorAndBotInChannel(
		guild,
		actor,
		channel,
		PermissionFlagsBits.ManageMessages,
	);
	if (!perms.ok) return perms;

	if (!Number.isInteger(amount) || amount < 1 || amount > 100) {
		return { ok: false, key: "invalidAmount" };
	}

	const fetched = await channel.messages
		.fetch({
			limit: targetUserId ? 100 : amount,
			...(beforeMessageId ? { before: beforeMessageId } : {}),
		})
		.catch(() => null);
	if (!fetched) return { ok: false, key: "failed" };

	const candidates = targetUserId
		? fetched.filter((msg) => msg.author.id === targetUserId).first(amount)
		: [...fetched.values()];
	if (candidates.length === 0) {
		return { ok: false, key: "noMessages" };
	}

	const deleted = await channel.bulkDelete(candidates, true).catch(() => null);
	if (!deleted) return { ok: false, key: "failed" };
	if (deleted.size === 0) return { ok: false, key: "noMessages" };

	return { ok: true, count: deleted.size };
}

export async function runPurgePrefix(
	message: Message,
	args: string[],
): Promise<void> {
	if (!message.guild || !message.channel.isTextBased()) return;
	const amount = Number(args[0]);
	const rawFilter = args[1]?.trim();
	const targetUserId = rawFilter
		? rawFilter.match(MENTION_OR_ID)?.[1]
		: undefined;
	if (rawFilter && !targetUserId) {
		await message.reply({
			embeds: [errorEmbed("userNotFound")],
		});
		return;
	}

	const result = await performPurge(
		message.guild,
		message.member,
		message.channel as GuildTextBasedChannel,
		amount,
		targetUserId,
		message.id,
	);
	if (!result.ok) {
		await message.reply({ embeds: [errorEmbed(result.key)] });
		return;
	}

	await message.reply({
		components: [okContainer(`-# Deleted **${result.count}** message(s).`)],
		flags: MessageFlags.IsComponentsV2,
	});
}

export async function runPurgeSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	if (!interaction.guild || !interaction.channel?.isTextBased()) {
		await interaction.editReply({
			embeds: [errorEmbed("guildOnly")],
		});
		return;
	}

	const amount = interaction.options.getInteger("amount", true);
	const user = interaction.options.getUser("user");
	const actor = await fetchMember(interaction.guild, interaction.user.id);

	const result = await performPurge(
		interaction.guild,
		actor,
		interaction.channel as GuildTextBasedChannel,
		amount,
		user?.id,
	);
	if (!result.ok) {
		await interaction.editReply({
			embeds: [errorEmbed(result.key)],
		});
		return;
	}

	await interaction.editReply({
		components: [okContainer(`-# Deleted **${result.count}** message(s).`)],
		flags: MessageFlags.IsComponentsV2,
	});
}

async function performSlowmode(
	guild: Guild,
	actor: GuildMember | null,
	channel: unknown,
	input: string,
): Promise<{ ok: true; seconds: number } | { ok: false; key: ErrorKey }> {
	const perms = await checkActorAndBotInChannel(
		guild,
		actor,
		channel,
		PermissionFlagsBits.ManageChannels,
	);
	if (!perms.ok) return perms;

	if (
		!channel ||
		typeof channel !== "object" ||
		!("setRateLimitPerUser" in channel) ||
		typeof channel.setRateLimitPerUser !== "function"
	) {
		return { ok: false, key: "channelUnsupported" };
	}

	const seconds = parseSlowmode(input);
	if (seconds === null) {
		return { ok: false, key: "invalidSlowmode" };
	}

	const updated = await (
		channel as {
			setRateLimitPerUser: (s: number, r?: string) => Promise<unknown>;
		}
	)
		.setRateLimitPerUser(
			seconds,
			`Slowmode set by ${perms.actor.user.username} (${perms.actor.id})`,
		)
		.then(() => true)
		.catch(() => false);
	return updated ? { ok: true, seconds } : { ok: false, key: "failed" };
}

export async function runSlowmodePrefix(
	message: Message,
	args: string[],
): Promise<void> {
	if (!message.guild) return;
	const raw = args[0] ?? "";

	const result = await performSlowmode(
		message.guild,
		message.member,
		message.channel,
		raw,
	);
	if (!result.ok) {
		await message.reply({ embeds: [errorEmbed(result.key)] });
		return;
	}

	const text =
		result.seconds === 0
			? "-# Slowmode disabled."
			: `-# Slowmode set to **${raw.trim()}**.`;
	await message.reply({
		components: [okContainer(text)],
		flags: MessageFlags.IsComponentsV2,
	});
}

export async function runSlowmodeSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	if (!interaction.guild) {
		await interaction.editReply({
			embeds: [errorEmbed("guildOnly")],
		});
		return;
	}

	const raw = interaction.options.getString("time", true).trim();
	const actor = await fetchMember(interaction.guild, interaction.user.id);
	const result = await performSlowmode(
		interaction.guild,
		actor,
		interaction.channel,
		raw,
	);
	if (!result.ok) {
		await interaction.editReply({ embeds: [errorEmbed(result.key)] });
		return;
	}

	const text =
		result.seconds === 0
			? "-# Slowmode disabled."
			: `-# Slowmode set to **${raw}**.`;
	await interaction.editReply({
		components: [okContainer(text)],
		flags: MessageFlags.IsComponentsV2,
	});
}

async function performChannelToggle(
	guild: Guild,
	actor: GuildMember | null,
	channel: unknown,
	action: ChannelToggleAction,
): Promise<{ ok: true } | { ok: false; key: ErrorKey }> {
	const perms = await checkActorAndBotInChannel(
		guild,
		actor,
		channel,
		PermissionFlagsBits.ManageRoles,
	);
	if (!perms.ok) return perms;

	if (
		!channel ||
		typeof channel !== "object" ||
		!("permissionOverwrites" in channel) ||
		!channel.permissionOverwrites ||
		typeof (channel.permissionOverwrites as { edit?: unknown }).edit !==
			"function"
	) {
		return { ok: false, key: "channelUnsupported" };
	}

	const cfg = CHANNEL_TOGGLE_CONFIG[action];
	const channelId =
		"id" in channel && typeof channel.id === "string" ? channel.id : "";
	const cacheKey = `${channelId}:${cfg.overwrite}`;
	const overwrites = channel.permissionOverwrites as {
		cache?: {
			get: (
				id: string,
			) => { allow?: { has: (bit: bigint) => boolean } } | undefined;
		};
		edit: (
			id: string,
			overwrites: Record<string, boolean | null>,
			options?: { reason?: string },
		) => Promise<unknown>;
	};
	const overwriteBit =
		cfg.overwrite === "SendMessages"
			? PermissionFlagsBits.SendMessages
			: PermissionFlagsBits.ViewChannel;
	const isRestricting = cfg.value === false;
	const hadExplicitAllow = Boolean(
		overwrites.cache?.get(guild.roles.everyone.id)?.allow?.has(overwriteBit),
	);

	let nextValue: boolean | null = cfg.value;
	if (!isRestricting && priorEveryoneAllows.has(cacheKey)) {
		nextValue = true;
	}
	const reason = `${action} by ${perms.actor.user.username} (${perms.actor.id})`;

	if (isRestricting) {
		const botUpdated = await overwrites
			.edit(perms.me.id, { [cfg.overwrite]: true }, { reason })
			.then(() => true)
			.catch(() => false);
		if (!botUpdated) return { ok: false, key: "failed" };
	}

	const updated = await overwrites
		.edit(guild.roles.everyone.id, { [cfg.overwrite]: nextValue }, { reason })
		.then(() => true)
		.catch(() => false);
	if (!updated) return { ok: false, key: "failed" };

	if (isRestricting && hadExplicitAllow && channelId) {
		priorEveryoneAllows.set(cacheKey, true);
	} else if (!isRestricting && channelId) {
		priorEveryoneAllows.delete(cacheKey);
	}
	return { ok: true };
}

export async function runChannelTogglePrefix(
	action: ChannelToggleAction,
	message: Message,
): Promise<void> {
	if (!message.guild) return;
	const result = await performChannelToggle(
		message.guild,
		message.member,
		message.channel,
		action,
	);
	if (!result.ok) {
		await message.reply({ embeds: [errorEmbed(result.key)] });
		return;
	}

	await message.reply({
		components: [okContainer(CHANNEL_TOGGLE_CONFIG[action].text)],
		flags: MessageFlags.IsComponentsV2,
	});
}

export async function runChannelToggleSlash(
	action: ChannelToggleAction,
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	if (!interaction.guild) {
		await interaction.editReply({
			embeds: [errorEmbed("guildOnly")],
		});
		return;
	}

	const actor = await fetchMember(interaction.guild, interaction.user.id);
	const result = await performChannelToggle(
		interaction.guild,
		actor,
		interaction.channel,
		action,
	);
	if (!result.ok) {
		await interaction.editReply({ embeds: [errorEmbed(result.key)] });
		return;
	}

	await interaction.editReply({
		components: [okContainer(CHANNEL_TOGGLE_CONFIG[action].text)],
		flags: MessageFlags.IsComponentsV2,
	});
}

async function performNick(
	guild: Guild,
	actor: GuildMember | null,
	target: ModerationTarget,
	rawNick: string,
): Promise<
	{ ok: true; user: User; nick: string | null } | { ok: false; key: ErrorKey }
> {
	const perms = await checkActorAndBot(
		guild,
		actor,
		PermissionFlagsBits.ManageNicknames,
	);
	if (!perms.ok) return perms;

	if (!target.member) return { ok: false, key: "memberNotFound" };

	const hierarchyError = checkMemberHierarchy(
		guild,
		perms.actor,
		perms.me,
		target.member,
	);
	if (hierarchyError) return { ok: false, key: hierarchyError };

	const cleaned = rawNick.trim();
	const nick =
		!cleaned ||
		cleaned.toLowerCase() === "clear" ||
		cleaned.toLowerCase() === "reset"
			? null
			: cleaned;
	if (nick && nick.length > 32) {
		return { ok: false, key: "nickTooLong" };
	}

	const updated = await target.member
		.setNickname(
			nick,
			`Nickname changed by ${perms.actor.user.username} (${perms.actor.id})`,
		)
		.then(() => true)
		.catch(() => false);
	return updated
		? { ok: true, user: target.user, nick }
		: { ok: false, key: "failed" };
}

export async function runNickPrefix(
	message: Message,
	args: string[],
): Promise<void> {
	if (!message.guild) return;
	const target = await resolveTarget(
		message.client,
		message.guild,
		args[0] ?? "",
	);
	if (!target) {
		await message.reply({
			embeds: [errorEmbed("userNotFound")],
		});
		return;
	}

	const result = await performNick(
		message.guild,
		message.member,
		target,
		args.slice(1).join(" "),
	);
	if (!result.ok) {
		await message.reply({ embeds: [errorEmbed(result.key)] });
		return;
	}

	const user = escapeMarkdown(result.user.username);
	const text = result.nick
		? `-# Changed **${user}**'s nickname to **${escapeMarkdown(result.nick)}**.`
		: `-# Reset **${user}**'s nickname.`;
	await message.reply({
		components: [okContainer(text)],
		flags: MessageFlags.IsComponentsV2,
	});
}

export async function runNickSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	if (!interaction.guild) {
		await interaction.editReply({
			embeds: [errorEmbed("guildOnly")],
		});
		return;
	}

	const user = interaction.options.getUser("user", true);
	const target = await resolveTarget(
		interaction.client,
		interaction.guild,
		user,
	);
	if (!target) {
		await interaction.editReply({
			embeds: [errorEmbed("userNotFound")],
		});
		return;
	}

	const actor = await fetchMember(interaction.guild, interaction.user.id);
	const nick = interaction.options.getString("nickname") ?? "";
	const result = await performNick(interaction.guild, actor, target, nick);
	if (!result.ok) {
		await interaction.editReply({ embeds: [errorEmbed(result.key)] });
		return;
	}

	const username = escapeMarkdown(result.user.username);
	const text = result.nick
		? `-# Changed **${username}**'s nickname to **${escapeMarkdown(result.nick)}**.`
		: `-# Reset **${username}**'s nickname.`;
	await interaction.editReply({
		components: [okContainer(text)],
		flags: MessageFlags.IsComponentsV2,
	});
}

async function resolveRole(guild: Guild, query: string): Promise<Role | null> {
	const id = query.trim().match(ROLE_MENTION_OR_ID)?.[1];
	if (id) return guild.roles.fetch(id).catch(() => null);

	const needle = query.trim().toLowerCase();
	if (!needle) return null;
	return (
		guild.roles.cache.find((role) => role.name.toLowerCase() === needle) ?? null
	);
}

async function performRoleToggle(
	guild: Guild,
	actor: GuildMember | null,
	target: ModerationTarget,
	role: Role,
): Promise<
	| { ok: true; user: User; role: Role; added: boolean }
	| { ok: false; key: ErrorKey }
> {
	const perms = await checkActorAndBot(
		guild,
		actor,
		PermissionFlagsBits.ManageRoles,
	);
	if (!perms.ok) return perms;

	const freshMember = await guild.members
		.fetch({ user: target.user.id, force: true })
		.catch(() => null);
	if (!freshMember) return { ok: false, key: "memberNotFound" };

	const memberError = checkMemberHierarchy(
		guild,
		perms.actor,
		perms.me,
		freshMember,
	);
	if (memberError) return { ok: false, key: memberError };

	const roleError = checkRoleHierarchy(guild, perms.actor, perms.me, role);
	if (roleError) return { ok: false, key: roleError };

	const hasRole = freshMember.roles.cache.has(role.id);
	const reason = `Role ${hasRole ? "removed" : "added"} by ${perms.actor.user.username} (${perms.actor.id})`;
	const updated = await (hasRole
		? freshMember.roles.remove(role, reason)
		: freshMember.roles.add(role, reason)
	)
		.then(() => true)
		.catch(() => false);
	return updated
		? { ok: true, user: target.user, role, added: !hasRole }
		: { ok: false, key: "failed" };
}

function roleToggleText(result: {
	user: User;
	role: Role;
	added: boolean;
}): string {
	const user = escapeMarkdown(result.user.username);
	const role = `<@&${result.role.id}>`;
	return result.added
		? `-# Added ${role} to **${user}**.`
		: `-# Removed ${role} from **${user}**.`;
}

export async function runRolePrefix(
	message: Message,
	args: string[],
): Promise<void> {
	if (!message.guild) return;
	const target = await resolveTarget(
		message.client,
		message.guild,
		args[0] ?? "",
	);
	if (!target) {
		await message.reply({
			embeds: [errorEmbed("userNotFound")],
		});
		return;
	}

	const role = await resolveRole(message.guild, args.slice(1).join(" "));
	if (!role) {
		await message.reply({
			embeds: [errorEmbed("roleNotFound")],
		});
		return;
	}

	const result = await performRoleToggle(
		message.guild,
		message.member,
		target,
		role,
	);
	if (!result.ok) {
		await message.reply({ embeds: [errorEmbed(result.key)] });
		return;
	}

	await message.reply({
		components: [okContainer(roleToggleText(result))],
		flags: MessageFlags.IsComponentsV2,
	});
}

export async function runRoleSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	if (!interaction.guild) {
		await interaction.editReply({
			embeds: [errorEmbed("guildOnly")],
		});
		return;
	}

	const user = interaction.options.getUser("user", true);
	const target = await resolveTarget(
		interaction.client,
		interaction.guild,
		user,
	);
	if (!target) {
		await interaction.editReply({
			embeds: [errorEmbed("userNotFound")],
		});
		return;
	}

	const roleOption = interaction.options.getRole("role", true);
	const role = await interaction.guild.roles
		.fetch(roleOption.id)
		.catch(() => null);
	if (!role) {
		await interaction.editReply({
			embeds: [errorEmbed("roleNotFound")],
		});
		return;
	}

	const actor = await fetchMember(interaction.guild, interaction.user.id);
	const result = await performRoleToggle(
		interaction.guild,
		actor,
		target,
		role,
	);
	if (!result.ok) {
		await interaction.editReply({ embeds: [errorEmbed(result.key)] });
		return;
	}

	await interaction.editReply({
		components: [okContainer(roleToggleText(result))],
		flags: MessageFlags.IsComponentsV2,
	});
}
