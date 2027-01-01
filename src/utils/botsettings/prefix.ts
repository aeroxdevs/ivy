import { Colors, type ContainerBuilder } from "discord.js";
import {
	ActionRow,
	baseContainer,
	linkButton,
	Separator,
	TextDisplay,
} from "@/utils/core/components";

export const SUPPORT_SERVER_URL = "https://discord.gg/aerox";

export function buildPrefixChangedContainer(
	userId: string,
	prefix: string,
): ContainerBuilder {
	return baseContainer(
		[
			TextDisplay(
				`<@${userId}> · [**Guild Prefix**](${SUPPORT_SERVER_URL}) has been **changed** to \`${prefix}\``,
			),
		],
		Colors.White,
	);
}

export function buildPrefixInfoContainer(
	userId: string,
	prefix: string,
): ContainerBuilder {
	return baseContainer(
		[
			TextDisplay(
				`<@${userId}> · [**Guild Prefix**](${SUPPORT_SERVER_URL}) for this **server** is \`${prefix}\``,
			),
		],
		Colors.White,
	);
}

export function buildPrefixMentionContainer(
	userId: string,
	guildName: string,
	prefix: string,
): ContainerBuilder {
	return baseContainer(
		[
			TextDisplay(
				`<@${userId}> My prefix in ${guildName} is **${prefix}**\nChange it with \`${prefix}prefix set (prefix)\``,
			),
			Separator(),
			ActionRow([linkButton("Support Server", SUPPORT_SERVER_URL)]),
		],
		Colors.White,
	);
}
