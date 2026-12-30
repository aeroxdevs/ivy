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
import { type Locale, type TranslationKey, translate } from "@/i18n";
import { resolveLocale } from "@/services/locale";
import { baseContainer, TextDisplay } from "@/utils/components";
import { UTILITY_COLOR } from "@/utils/utility";

export type ModerationAction =
	"ban" | "unban" | "kick" | "softban" | "mute" | "unmute";

interface ModerationTarget {
	user: User;
	member: GuildMember | null;
}

type ModerationResult =
	{ ok: true; user: User } | { ok: false; key: TranslationKey };

const SUCCESS_KEYS: Record<ModerationAction, TranslationKey> = {
	ban: "moderation.banned",
	unban: "moderation.unbanned",
	kick: "moderation.kicked",
	softban: "moderation.softbanned",
	mute: "moderation.muted",
	unmute: "moderation.unmuted",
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
): TranslationKey | null {
	if (member.id === guild.ownerId) return "moderation.owner";
	if (member.id === actor.id) return "moderation.self";
	if (
		member.id === me.id ||
		member.roles.highest.position >= me.roles.highest.position
	) {
		return "moderation.hierarchy";
	}
	if (
		actor.id !== guild.ownerId &&
		member.roles.highest.position >= actor.roles.highest.position
	) {
		return "moderation.hierarchy";
	}
	return null;
}

function checkRoleHierarchy(
	guild: Guild,
	actor: GuildMember,
	me: GuildMember,
	role: Role,
): TranslationKey | null {
	if (role.id === guild.id) return "moderation.roleEveryone";
	if (role.managed) return "moderation.roleManaged";
	if (role.position >= me.roles.highest.position) {
		return "moderation.roleHierarchy";
	}
	if (
		actor.id !== guild.ownerId &&
		role.position >= actor.roles.highest.position
	) {
		return "moderation.roleHierarchy";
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
	| { ok: false; key: TranslationKey }
> {
	if (!actor) return { ok: false, key: "moderation.permission" };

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
		return { ok: false, key: "moderation.permission" };
	}

	const me =
		guild.members.me ?? (await guild.members.fetchMe().catch(() => null));
	if (!me) return { ok: false, key: "moderation.botPermission" };

	const botPerms = permissionsFor
		? permissionsFor.call(channel, me)
		: me.permissions;
	if (!botPerms?.has(flag)) {
		return { ok: false, key: "moderation.botPermission" };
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
	| { ok: false; key: TranslationKey }
> {
	if (!actor?.permissions.has(flag)) {
		return { ok: false, key: "moderation.permission" };
	}
	const me =
		guild.members.me ?? (await guild.members.fetchMe().catch(() => null));
	if (!me?.permissions.has(flag)) {
		return { ok: false, key: "moderation.botPermission" };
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

function errorEmbed(locale: Locale, key: TranslationKey): EmbedBuilder {
	return new EmbedBuilder()
		.setColor("Red")
		.setDescription(translate(locale, key));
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
	locale: Locale,
	options: ModerationMessageOptions = {},
): ContainerBuilder {
	const lines = [
		translate(locale, SUCCESS_KEYS[action], {
			user: escapeMarkdown(user.username),
			id: user.id,
			time: options.time ?? "",
		}),
	];

	if (options.reason) {
		lines.push(
			translate(locale, "moderation.reasonLine", { reason: options.reason }),
		);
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
	if (!actor) return { ok: false, key: "moderation.permission" };

	const cleanReason = reason?.trim() || undefined;

	const flag = PERMISSION_FLAGS[action];
	const perms = await checkActorAndBot(guild, actor, flag);
	if (!perms.ok) return perms;
	const { me } = perms;

	const { user, member } = target;

	if (action === "unban") {
		const banned = await guild.bans.fetch(user.id).catch(() => null);
		if (!banned) return { ok: false, key: "moderation.notBanned" };

		const removed = await guild.bans
			.remove(user.id)
			.then(() => true)
			.catch(() => false);
		return removed
			? { ok: true, user }
			: { ok: false, key: "moderation.failed" };
	}

	if (!member) return { ok: false, key: "moderation.memberNotFound" };

	const hierarchyError = checkMemberHierarchy(guild, perms.actor, me, member);
	if (hierarchyError) return { ok: false, key: hierarchyError };

	if (action === "mute") {
		const duration = timeoutInput ? parseTimeout(timeoutInput) : null;
		if (!duration) return { ok: false, key: "moderation.invalidTime" };

		const auditReason = `Muted by ${actor.user.username} (${actor.id}) for ${timeoutInput?.trim() ?? ""} | Reason: ${cleanReason ?? "None"}`;
		const muted = await member
			.timeout(duration, auditReason)
			.then(() => true)
			.catch(() => false);
		return muted ? { ok: true, user } : { ok: false, key: "moderation.failed" };
	}

	if (action === "unmute") {
		const unmuted = await member
			.timeout(null)
			.then(() => true)
			.catch(() => false);
		return unmuted
			? { ok: true, user }
			: { ok: false, key: "moderation.failed" };
	}

	if (action === "kick") {
		const kicked = await member
			.kick()
			.then(() => true)
			.catch(() => false);
		return kicked
			? { ok: true, user }
			: { ok: false, key: "moderation.failed" };
	}

	if (action === "softban") {
		// Discord deletes messages from the last 7 days for a ban.
		const softbanned = await guild.members
			.ban(user.id, { deleteMessageSeconds: 604800 })
			.then(() => true)
			.catch(() => false);
		if (!softbanned) return { ok: false, key: "moderation.failed" };

		const removed = await guild.bans
			.remove(user.id)
			.then(() => true)
			.catch(() => false);
		return removed
			? { ok: true, user }
			: { ok: false, key: "moderation.failed" };
	}

	const auditReason = `Banned by ${actor.user.username} (${actor.id}) | Reason: ${cleanReason ?? "None"}`;
	const banned = await guild.members
		.ban(user.id, { reason: auditReason })
		.then(() => true)
		.catch(() => false);
	return banned ? { ok: true, user } : { ok: false, key: "moderation.failed" };
}

export async function runModerationPrefix(
	action: ModerationAction,
	message: Message,
	args: string[],
): Promise<void> {
	if (!message.guild) return;

	const locale = await resolveLocale(message.guildId);
	const target = await resolveTarget(
		message.client,
		message.guild,
		args[0] ?? "",
	);

	if (!target) {
		await message.reply({
			embeds: [errorEmbed(locale, "moderation.userNotFound")],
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
		await message.reply({ embeds: [errorEmbed(locale, result.key)] });
		return;
	}

	await message.reply({
		components: [
			buildModerationContainer(action, result.user, locale, {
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
	const locale = await resolveLocale(interaction.guildId);

	if (!interaction.guild) {
		await interaction.reply({
			embeds: [errorEmbed(locale, "error.guildOnly")],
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
			embeds: [errorEmbed(locale, "moderation.userNotFound")],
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
		await interaction.reply({ embeds: [errorEmbed(locale, result.key)] });
		return;
	}

	await interaction.reply({
		components: [
			buildModerationContainer(action, result.user, locale, {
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
		key: TranslationKey;
	}
> = {
	lock: { overwrite: "SendMessages", value: false, key: "moderation.locked" },
	unlock: {
		overwrite: "SendMessages",
		value: null,
		key: "moderation.unlocked",
	},
	hide: { overwrite: "ViewChannel", value: false, key: "moderation.hidden" },
	unhide: { overwrite: "ViewChannel", value: null, key: "moderation.unhidden" },
};

async function performPurge(
	guild: Guild,
	actor: GuildMember | null,
	channel: GuildTextBasedChannel,
	amount: number,
	targetUserId?: string,
	beforeMessageId?: string,
): Promise<{ ok: true; count: number } | { ok: false; key: TranslationKey }> {
	const perms = await checkActorAndBotInChannel(
		guild,
		actor,
		channel,
		PermissionFlagsBits.ManageMessages,
	);
	if (!perms.ok) return perms;

	if (!Number.isInteger(amount) || amount < 1 || amount > 100) {
		return { ok: false, key: "moderation.invalidAmount" };
	}

	const fetched = await channel.messages
		.fetch({
			limit: targetUserId ? 100 : amount,
			...(beforeMessageId ? { before: beforeMessageId } : {}),
		})
		.catch(() => null);
	if (!fetched) return { ok: false, key: "moderation.failed" };

	const candidates = targetUserId
		? fetched.filter((msg) => msg.author.id === targetUserId).first(amount)
		: [...fetched.values()];
	if (candidates.length === 0) {
		return { ok: false, key: "moderation.noMessages" };
	}

	const deleted = await channel.bulkDelete(candidates, true).catch(() => null);
	if (!deleted) return { ok: false, key: "moderation.failed" };
	if (deleted.size === 0) return { ok: false, key: "moderation.noMessages" };

	return { ok: true, count: deleted.size };
}

export async function runPurgePrefix(
	message: Message,
	args: string[],
): Promise<void> {
	if (!message.guild || !message.channel.isTextBased()) return;
	const locale = await resolveLocale(message.guildId);
	const amount = Number(args[0]);
	const rawFilter = args[1]?.trim();
	const targetUserId = rawFilter
		? rawFilter.match(MENTION_OR_ID)?.[1]
		: undefined;
	if (rawFilter && !targetUserId) {
		await message.reply({
			embeds: [errorEmbed(locale, "moderation.userNotFound")],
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
		await message.reply({ embeds: [errorEmbed(locale, result.key)] });
		return;
	}

	await message.reply({
		components: [
			okContainer(
				translate(locale, "moderation.purged", { count: result.count }),
			),
		],
		flags: MessageFlags.IsComponentsV2,
	});
}

export async function runPurgeSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const locale = await resolveLocale(interaction.guildId);
	if (!interaction.guild || !interaction.channel?.isTextBased()) {
		await interaction.editReply({
			embeds: [errorEmbed(locale, "error.guildOnly")],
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
			embeds: [errorEmbed(locale, result.key)],
		});
		return;
	}

	await interaction.editReply({
		components: [
			okContainer(
				translate(locale, "moderation.purged", { count: result.count }),
			),
		],
		flags: MessageFlags.IsComponentsV2,
	});
}

async function performSlowmode(
	guild: Guild,
	actor: GuildMember | null,
	channel: unknown,
	input: string,
): Promise<{ ok: true; seconds: number } | { ok: false; key: TranslationKey }> {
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
		return { ok: false, key: "moderation.channelUnsupported" };
	}

	const seconds = parseSlowmode(input);
	if (seconds === null) {
		return { ok: false, key: "moderation.invalidSlowmode" };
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
	return updated
		? { ok: true, seconds }
		: { ok: false, key: "moderation.failed" };
}

export async function runSlowmodePrefix(
	message: Message,
	args: string[],
): Promise<void> {
	if (!message.guild) return;
	const locale = await resolveLocale(message.guildId);
	const raw = args[0] ?? "";

	const result = await performSlowmode(
		message.guild,
		message.member,
		message.channel,
		raw,
	);
	if (!result.ok) {
		await message.reply({ embeds: [errorEmbed(locale, result.key)] });
		return;
	}

	const text =
		result.seconds === 0
			? translate(locale, "moderation.slowmodeOff")
			: translate(locale, "moderation.slowmodeSet", { time: raw.trim() });
	await message.reply({
		components: [okContainer(text)],
		flags: MessageFlags.IsComponentsV2,
	});
}

export async function runSlowmodeSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const locale = await resolveLocale(interaction.guildId);
	if (!interaction.guild) {
		await interaction.editReply({
			embeds: [errorEmbed(locale, "error.guildOnly")],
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
		await interaction.editReply({ embeds: [errorEmbed(locale, result.key)] });
		return;
	}

	const text =
		result.seconds === 0
			? translate(locale, "moderation.slowmodeOff")
			: translate(locale, "moderation.slowmodeSet", { time: raw });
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
): Promise<{ ok: true } | { ok: false; key: TranslationKey }> {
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
		return { ok: false, key: "moderation.channelUnsupported" };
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
		if (!botUpdated) return { ok: false, key: "moderation.failed" };
	}

	const updated = await overwrites
		.edit(guild.roles.everyone.id, { [cfg.overwrite]: nextValue }, { reason })
		.then(() => true)
		.catch(() => false);
	if (!updated) return { ok: false, key: "moderation.failed" };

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
	const locale = await resolveLocale(message.guildId);
	const result = await performChannelToggle(
		message.guild,
		message.member,
		message.channel,
		action,
	);
	if (!result.ok) {
		await message.reply({ embeds: [errorEmbed(locale, result.key)] });
		return;
	}

	await message.reply({
		components: [
			okContainer(translate(locale, CHANNEL_TOGGLE_CONFIG[action].key)),
		],
		flags: MessageFlags.IsComponentsV2,
	});
}

export async function runChannelToggleSlash(
	action: ChannelToggleAction,
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const locale = await resolveLocale(interaction.guildId);
	if (!interaction.guild) {
		await interaction.editReply({
			embeds: [errorEmbed(locale, "error.guildOnly")],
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
		await interaction.editReply({ embeds: [errorEmbed(locale, result.key)] });
		return;
	}

	await interaction.editReply({
		components: [
			okContainer(translate(locale, CHANNEL_TOGGLE_CONFIG[action].key)),
		],
		flags: MessageFlags.IsComponentsV2,
	});
}

async function performNick(
	guild: Guild,
	actor: GuildMember | null,
	target: ModerationTarget,
	rawNick: string,
): Promise<
	| { ok: true; user: User; nick: string | null }
	| { ok: false; key: TranslationKey }
> {
	const perms = await checkActorAndBot(
		guild,
		actor,
		PermissionFlagsBits.ManageNicknames,
	);
	if (!perms.ok) return perms;

	if (!target.member) return { ok: false, key: "moderation.memberNotFound" };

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
		return { ok: false, key: "moderation.nickTooLong" };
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
		: { ok: false, key: "moderation.failed" };
}

export async function runNickPrefix(
	message: Message,
	args: string[],
): Promise<void> {
	if (!message.guild) return;
	const locale = await resolveLocale(message.guildId);
	const target = await resolveTarget(
		message.client,
		message.guild,
		args[0] ?? "",
	);
	if (!target) {
		await message.reply({
			embeds: [errorEmbed(locale, "moderation.userNotFound")],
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
		await message.reply({ embeds: [errorEmbed(locale, result.key)] });
		return;
	}

	const text = result.nick
		? translate(locale, "moderation.nickChanged", {
				user: escapeMarkdown(result.user.username),
				nick: escapeMarkdown(result.nick),
			})
		: translate(locale, "moderation.nickCleared", {
				user: escapeMarkdown(result.user.username),
			});
	await message.reply({
		components: [okContainer(text)],
		flags: MessageFlags.IsComponentsV2,
	});
}

export async function runNickSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const locale = await resolveLocale(interaction.guildId);
	if (!interaction.guild) {
		await interaction.editReply({
			embeds: [errorEmbed(locale, "error.guildOnly")],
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
			embeds: [errorEmbed(locale, "moderation.userNotFound")],
		});
		return;
	}

	const actor = await fetchMember(interaction.guild, interaction.user.id);
	const nick = interaction.options.getString("nickname") ?? "";
	const result = await performNick(interaction.guild, actor, target, nick);
	if (!result.ok) {
		await interaction.editReply({ embeds: [errorEmbed(locale, result.key)] });
		return;
	}

	const text = result.nick
		? translate(locale, "moderation.nickChanged", {
				user: escapeMarkdown(result.user.username),
				nick: escapeMarkdown(result.nick),
			})
		: translate(locale, "moderation.nickCleared", {
				user: escapeMarkdown(result.user.username),
			});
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
	| { ok: false; key: TranslationKey }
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
	if (!freshMember) return { ok: false, key: "moderation.memberNotFound" };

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
		: { ok: false, key: "moderation.failed" };
}

export async function runRolePrefix(
	message: Message,
	args: string[],
): Promise<void> {
	if (!message.guild) return;
	const locale = await resolveLocale(message.guildId);
	const target = await resolveTarget(
		message.client,
		message.guild,
		args[0] ?? "",
	);
	if (!target) {
		await message.reply({
			embeds: [errorEmbed(locale, "moderation.userNotFound")],
		});
		return;
	}

	const role = await resolveRole(message.guild, args.slice(1).join(" "));
	if (!role) {
		await message.reply({
			embeds: [errorEmbed(locale, "moderation.roleNotFound")],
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
		await message.reply({ embeds: [errorEmbed(locale, result.key)] });
		return;
	}

	const text = translate(
		locale,
		result.added ? "moderation.roleAdded" : "moderation.roleRemoved",
		{
			user: escapeMarkdown(result.user.username),
			role: `<@&${result.role.id}>`,
		},
	);
	await message.reply({
		components: [okContainer(text)],
		flags: MessageFlags.IsComponentsV2,
	});
}

export async function runRoleSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const locale = await resolveLocale(interaction.guildId);
	if (!interaction.guild) {
		await interaction.editReply({
			embeds: [errorEmbed(locale, "error.guildOnly")],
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
			embeds: [errorEmbed(locale, "moderation.userNotFound")],
		});
		return;
	}

	const roleOption = interaction.options.getRole("role", true);
	const role = await interaction.guild.roles
		.fetch(roleOption.id)
		.catch(() => null);
	if (!role) {
		await interaction.editReply({
			embeds: [errorEmbed(locale, "moderation.roleNotFound")],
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
		await interaction.editReply({ embeds: [errorEmbed(locale, result.key)] });
		return;
	}

	const text = translate(
		locale,
		result.added ? "moderation.roleAdded" : "moderation.roleRemoved",
		{
			user: escapeMarkdown(result.user.username),
			role: `<@&${result.role.id}>`,
		},
	);
	await interaction.editReply({
		components: [okContainer(text)],
		flags: MessageFlags.IsComponentsV2,
	});
}
