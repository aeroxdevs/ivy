import fs from "node:fs";
import path from "node:path";
import { Colors, type ContainerBuilder } from "discord.js";
import { type Locale, type TranslationKey, translate } from "@/i18n";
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
} from "@/utils/components";
import { SUPPORT_SERVER_URL } from "@/utils/prefix";
import { ROLEPLAY_CATEGORIES } from "@/utils/roleplay";

export const HELP_SELECT_ID = "help:select";
export const SOURCE_CODE_URL = "https://github.com/shinoholic/ivy";
export const HELP_BANNER_NAME = "banner.png";
export const HELP_BANNER_URL = `attachment://${HELP_BANNER_NAME}`;

export type HelpCategory = "moderation" | "utility" | "roleplay" | "settings";
export type HelpView = HelpCategory | "home";

interface HelpCategoryInfo {
	labelKey: TranslationKey;
	commands: string[];
}

export const HELP_CATEGORIES: Record<HelpCategory, HelpCategoryInfo> = {
	moderation: {
		labelKey: "help.category.moderation",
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
		labelKey: "help.category.utility",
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
	roleplay: {
		labelKey: "help.category.roleplay",
		commands: [...ROLEPLAY_CATEGORIES],
	},
	settings: {
		labelKey: "help.category.settings",
		commands: ["prefix", "language"],
	},
};

export function helpBannerFiles(): { attachment: string; name: string }[] {
	const file = path.join(process.cwd(), "assets", HELP_BANNER_NAME);
	return fs.existsSync(file)
		? [{ attachment: file, name: HELP_BANNER_NAME }]
		: [];
}

function buildMenu(locale: Locale, view: HelpView) {
	const options: SelectOption[] = [];

	if (view !== "home") {
		options.push({
			label: translate(locale, "help.home"),
			value: "home",
		});
	}

	for (const [value, info] of Object.entries(HELP_CATEGORIES) as [
		HelpCategory,
		HelpCategoryInfo,
	][]) {
		options.push({
			label: translate(locale, info.labelKey),
			value,
			default: view === value,
		});
	}

	return ActionRow([
		SelectMenu(translate(locale, "help.placeholder"), options, HELP_SELECT_ID),
	]);
}

export function buildHelpHomeContainer(
	locale: Locale,
	includeBanner = true,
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
		buildMenu(locale, "home"),
		Separator(),
		TextDisplay(
			"-# Use **`,help (command)`** for details about a specific command.",
		),
	);

	return baseContainer(children, Colors.White);
}

export function buildHelpCategoryContainer(
	category: HelpCategory,
	locale: Locale,
): ContainerBuilder {
	const info = HELP_CATEGORIES[category];

	return baseContainer(
		[
			TextDisplay(`### ${translate(locale, info.labelKey)}`),
			TextDisplay(info.commands.map((name) => `\`${name}\``).join(" ")),
			Separator(),
			buildMenu(locale, category),
		],
		Colors.White,
	);
}
