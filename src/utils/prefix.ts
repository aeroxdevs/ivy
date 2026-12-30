import { Colors, type ContainerBuilder } from "discord.js";
import { type Locale, translate } from "@/i18n";
import {
	ActionRow,
	baseContainer,
	linkButton,
	Separator,
	TextDisplay,
} from "@/utils/components";

export const SUPPORT_SERVER_URL = "https://discord.gg/aerox";

export function buildPrefixChangedContainer(
	userId: string,
	prefix: string,
	locale: Locale,
): ContainerBuilder {
	return baseContainer(
		[
			TextDisplay(
				translate(locale, "prefix.changed", {
					user: `<@${userId}>`,
					url: SUPPORT_SERVER_URL,
					prefix,
				}),
			),
		],
		Colors.White,
	);
}

export function buildPrefixInfoContainer(
	userId: string,
	prefix: string,
	locale: Locale,
): ContainerBuilder {
	return baseContainer(
		[
			TextDisplay(
				translate(locale, "prefix.current", {
					user: `<@${userId}>`,
					url: SUPPORT_SERVER_URL,
					prefix,
				}),
			),
		],
		Colors.White,
	);
}

export function buildPrefixMentionContainer(
	userId: string,
	guildName: string,
	prefix: string,
	locale: Locale,
): ContainerBuilder {
	return baseContainer(
		[
			TextDisplay(
				translate(locale, "prefix.mention", {
					user: `<@${userId}>`,
					guild: guildName,
					prefix,
				}),
			),
			Separator(),
			ActionRow([
				linkButton(translate(locale, "prefix.support"), SUPPORT_SERVER_URL),
			]),
		],
		Colors.White,
	);
}
