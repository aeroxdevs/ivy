import {
	type ChatInputCommandInteraction,
	type ContainerBuilder,
	escapeMarkdown,
	type Message,
	MessageFlags,
} from "discord.js";
import {
	baseContainer,
	type ContainerChild,
	MediaGallery,
	TextDisplay,
} from "@/utils/core/components";

export const ROLEPLAY_COLOR = 0x3b3b3b;
export const GIFCDN_BASE_URL =
	"https://raw.githubusercontent.com/shinoholic/gifcdn/main";

const GIFCDN_INDEX_URL = `${GIFCDN_BASE_URL}/index.json`;
const GIF_INDEX_TTL_MS = 10 * 60 * 1000;

const USER_ID_PATTERN = /^\d{17,20}$/;
const MENTION_PATTERN = /^<@!?(\d{17,20})>$/;

export const ROLEPLAY_CATEGORIES = [
	"airkiss",
	"angrystare",
	"bite",
	"bleh",
	"blush",
	"brofist",
	"celebrate",
	"cheers",
	"clap",
	"confused",
	"cool",
	"cry",
	"cuddle",
	"dance",
	"drool",
	"evillaugh",
	"facepalm",
	"handhold",
	"happy",
	"headbang",
	"hug",
	"huh",
	"kiss",
	"laugh",
	"lick",
	"love",
	"mad",
	"nervous",
	"no",
	"nom",
	"nosebleed",
	"nuzzle",
	"nyah",
	"pat",
	"peek",
	"pinch",
	"poke",
	"pout",
	"punch",
	"roll",
	"run",
	"sad",
	"scared",
	"shout",
	"shrug",
	"shy",
	"sigh",
	"sing",
	"sip",
	"slap",
	"sleep",
	"slowclap",
	"smack",
	"smile",
	"smug",
	"sneeze",
	"sorry",
	"stare",
	"surprised",
	"sweat",
	"thumbsup",
	"tickle",
	"tired",
	"wave",
	"wink",
	"woah",
	"yawn",
	"yay",
	"yes",
] as const;

export type RoleplayCategory = (typeof ROLEPLAY_CATEGORIES)[number];

export const SLASH_ROLEPLAY_CATEGORIES: RoleplayCategory[] = [
	"hug",
	"kiss",
	"pat",
	"cuddle",
	"slap",
	"poke",
	"punch",
	"bite",
	"lick",
	"nom",
	"wave",
	"wink",
	"smile",
	"blush",
	"cry",
	"laugh",
	"dance",
	"clap",
	"happy",
	"sad",
	"mad",
	"shy",
	"love",
	"nuzzle",
	"thumbsup",
];

const ROLEPLAY_ACTIONS: Record<RoleplayCategory, string> = {
	airkiss: "blew a kiss to",
	angrystare: "glared at",
	bite: "bit",
	bleh: "stuck out their tongue at",
	blush: "blushed at",
	brofist: "brofisted",
	celebrate: "celebrated with",
	cheers: "cheered with",
	clap: "clapped for",
	confused: "looked confused at",
	cool: "acted cool with",
	cry: "cried with",
	cuddle: "cuddled",
	dance: "danced with",
	drool: "drooled over",
	evillaugh: "laughed evilly at",
	facepalm: "facepalmed at",
	handhold: "held hands with",
	happy: "was happy with",
	headbang: "headbanged with",
	hug: "hugged",
	huh: "looked puzzled at",
	kiss: "kissed",
	laugh: "laughed at",
	lick: "licked",
	love: "loved",
	mad: "got mad at",
	nervous: "got nervous around",
	no: "said no to",
	nom: "nommed",
	nosebleed: "got a nosebleed over",
	nuzzle: "nuzzled",
	nyah: "teased",
	pat: "patted",
	peek: "peeked at",
	pinch: "pinched",
	poke: "poked",
	pout: "pouted at",
	punch: "punched",
	roll: "rolled their eyes at",
	run: "ran from",
	sad: "felt sad with",
	scared: "got scared by",
	shout: "shouted at",
	shrug: "shrugged at",
	shy: "got shy around",
	sigh: "sighed at",
	sing: "sang with",
	sip: "sipped with",
	slap: "slapped",
	sleep: "slept with",
	slowclap: "slow clapped for",
	smack: "smacked",
	smile: "smiled at",
	smug: "gave a smug look to",
	sneeze: "sneezed on",
	sorry: "apologized to",
	stare: "stared at",
	surprised: "was surprised by",
	sweat: "sweated at",
	thumbsup: "gave a thumbs up to",
	tickle: "tickled",
	tired: "felt tired with",
	wave: "waved at",
	wink: "winked at",
	woah: "was amazed by",
	yawn: "yawned at",
	yay: "cheered for",
	yes: "agreed with",
};

interface GifIndexCache {
	categories: Record<string, number>;
	expiresAt: number;
}

const globalCache = globalThis as typeof globalThis & {
	__ivyGifIndexCache?: GifIndexCache;
	__ivyLastRoleplayGif?: Record<string, number>;
};

async function getGifIndex(): Promise<Record<string, number>> {
	const cached = globalCache.__ivyGifIndexCache;
	if (cached && cached.expiresAt > Date.now()) return cached.categories;

	const response = await fetch(GIFCDN_INDEX_URL, {
		signal: AbortSignal.timeout(5000),
	});
	if (!response.ok)
		throw new Error(`Failed to load gifcdn index (${response.status})`);

	const data = (await response.json()) as {
		categories?: Record<string, number>;
	};
	const categories = data.categories ?? {};

	globalCache.__ivyGifIndexCache = {
		categories,
		expiresAt: Date.now() + GIF_INDEX_TTL_MS,
	};

	return categories;
}

export async function pickRoleplayGif(
	category: RoleplayCategory,
): Promise<string> {
	const index = await getGifIndex();
	const count = index[category] ?? 0;
	if (count < 1) throw new Error(`No GIFs found for category "${category}"`);

	const last = globalCache.__ivyLastRoleplayGif?.[category];
	let number = Math.floor(Math.random() * count) + 1;
	if (count > 1 && number === last) number = (number % count) + 1;

	globalCache.__ivyLastRoleplayGif ??= {};
	globalCache.__ivyLastRoleplayGif[category] = number;

	return `${GIFCDN_BASE_URL}/${category}/${number}.gif`;
}

interface Nameable {
	displayName?: string | null;
	globalName?: string | null;
	username?: string | null;
}

function getDisplayName(entity: Nameable | null | undefined): string | null {
	if (!entity) return null;
	const name = entity.displayName ?? entity.globalName ?? entity.username;
	return name ? escapeMarkdown(name) : null;
}

export function buildRoleplayContainer(
	gifUrl: string,
	text?: string,
): ContainerBuilder {
	const children: ContainerChild[] = [];
	if (text) children.push(TextDisplay(text));
	children.push(MediaGallery([gifUrl]));
	return baseContainer(children, ROLEPLAY_COLOR);
}

export function roleplaySentence(
	category: RoleplayCategory,
	source: string,
	target: string,
): string {
	return `-# **${source}** ${ROLEPLAY_ACTIONS[category]} **${target}**`;
}

export async function buildRoleplayPayloadContainer(
	category: RoleplayCategory,
	sourceName: string | null,
	targetName: string | null,
): Promise<ContainerBuilder> {
	const gifUrl = await pickRoleplayGif(category);
	const text =
		sourceName && targetName
			? roleplaySentence(category, sourceName, targetName)
			: undefined;

	return buildRoleplayContainer(gifUrl, text);
}

async function resolveTargetName(
	message: Message,
	args: string[],
): Promise<string | null> {
	const raw = args[0];
	if (!raw) return null;

	const id =
		raw.match(MENTION_PATTERN)?.[1] ?? (USER_ID_PATTERN.test(raw) ? raw : null);
	if (!id) return null;

	if (message.guild) {
		const member = await message.guild.members.fetch(id).catch(() => null);
		if (member) return getDisplayName(member);
	}

	const user = await message.client.users.fetch(id).catch(() => null);
	return user ? getDisplayName(user) : null;
}

export async function runRoleplayPrefix(
	category: RoleplayCategory,
	message: Message,
	args: string[],
): Promise<void> {
	const sourceName = getDisplayName(message.member ?? message.author);
	const targetName = await resolveTargetName(message, args);

	const container = await buildRoleplayPayloadContainer(
		category,
		sourceName,
		targetName,
	);
	await message.reply({
		components: [container],
		flags: MessageFlags.IsComponentsV2,
	});
}

export async function runRoleplaySlash(
	category: RoleplayCategory,
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const member = interaction.member;
	const sourceName =
		member && "displayName" in member
			? getDisplayName(member)
			: getDisplayName(interaction.user);

	const targetMember = interaction.options.getMember("user");
	const targetName =
		targetMember && "displayName" in targetMember
			? getDisplayName(targetMember)
			: getDisplayName(interaction.options.getUser("user"));

	const container = await buildRoleplayPayloadContainer(
		category,
		sourceName,
		targetName,
	);
	await interaction.reply({
		components: [container],
		flags: MessageFlags.IsComponentsV2,
	});
}
