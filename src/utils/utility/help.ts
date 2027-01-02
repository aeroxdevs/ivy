import fs from "node:fs";
import path from "node:path";
import { Colors, type ContainerBuilder } from "discord.js";
import { SUPPORT_SERVER_URL } from "@/utils/botsettings/prefix";
import {
	ActionRow,
	baseContainer,
	type ContainerChild,
	linkButton,
	MediaGallery,
	SelectMenu,
	type SelectOption,
	Separator,
	TextDisplay,
} from "@/utils/core/components";
import { ROLEPLAY_CATEGORIES } from "@/utils/roleplay/roleplay";

export const HELP_SELECT_ID = "help:select";
export const SOURCE_CODE_URL = "https://github.com/shinoholic/ivy";
export const HELP_BANNER_NAME = "banner.png";
export const HELP_BANNER_URL = `attachment://${HELP_BANNER_NAME}`;

export type HelpCategory =
	"moderation" | "utility" | "social" | "roleplay" | "music" | "settings";
export type HelpView = HelpCategory | "home";

interface HelpCategoryInfo {
	label: string;
	commands: string[];
}

export const HELP_CATEGORIES: Record<HelpCategory, HelpCategoryInfo> = {
	moderation: {
		label: "Moderation",
		commands: [
			"ban",
			"unban",
			"kick",
			"softban",
			"mute",
			"unmute",
			"purge",
			"slowmode",
			"lock",
			"unlock",
			"hide",
			"unhide",
			"nick",
			"role",
		],
	},
	utility: {
		label: "Utility",
		commands: [
			"help",
			"ping",
			"botinfo",
			"userinfo",
			"serverinfo",
			"avatar",
			"banner",
			"guildbanner",
			"guildicon",
		],
	},
	social: {
		label: "Social",
		commands: ["pinterest", "roblox"],
	},
	roleplay: {
		label: "Roleplay",
		commands: [...ROLEPLAY_CATEGORIES],
	},
	music: {
		label: "Music",
		commands: [
			"play",
			"pause",
			"resume",
			"skip",
			"stop",
			"queue",
			"seek",
			"loop",
			"shuffle",
			"reverse",
			"move",
			"remove",
			"clear",
		],
	},
	settings: {
		label: "Bot Settings",
		commands: ["prefix", "staff"],
	},
};

export function helpBannerFiles(): { attachment: string; name: string }[] {
	const file = path.join(process.cwd(), "assets", HELP_BANNER_NAME);
	return fs.existsSync(file)
		? [{ attachment: file, name: HELP_BANNER_NAME }]
		: [];
}

function buildMenu(view: HelpView, ownerId?: string) {
	const customId = ownerId ? `${HELP_SELECT_ID}:${ownerId}` : HELP_SELECT_ID;
	const options: SelectOption[] = [];

	if (view !== "home") {
		options.push({
			label: "Home",
			value: "home",
		});
	}

	for (const [value, info] of Object.entries(HELP_CATEGORIES) as [
		HelpCategory,
		HelpCategoryInfo,
	][]) {
		options.push({
			label: info.label,
			value,
			default: view === value,
		});
	}

	return ActionRow([SelectMenu("Select a category", options, customId)]);
}

export function buildHelpHomeContainer(
	includeBanner = true,
	ownerId?: string,
): ContainerBuilder {
	const children: ContainerChild[] = [];

	if (includeBanner) {
		children.push(MediaGallery([HELP_BANNER_URL]));
	}

	children.push(
		TextDisplay(
			"-# **Your all-in-one Discord bot for effortless server control and a better community experience.**",
		),
		ActionRow([
			linkButton("Source Code", SOURCE_CODE_URL),
			linkButton("Support", SUPPORT_SERVER_URL),
		]),
		Separator(),
		buildMenu("home", ownerId),
		Separator(),
		TextDisplay(
			"-# Use **`,help (command)`** for details about a specific command.",
		),
	);

	return baseContainer(children, Colors.White);
}

export function buildHelpCategoryContainer(
	category: HelpCategory,
	ownerId?: string,
): ContainerBuilder {
	const info = HELP_CATEGORIES[category];

	return baseContainer(
		[
			TextDisplay(`### ${info.label}`),
			TextDisplay(info.commands.map((name) => `\`${name}\``).join(" ")),
			Separator(),
			buildMenu(category, ownerId),
		],
		Colors.White,
	);
}
