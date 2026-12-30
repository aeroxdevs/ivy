import {
	ChannelType,
	Colors,
	type ContainerBuilder,
	type Guild,
} from "discord.js";
import { type Locale, translate } from "@/i18n";
import {
	baseContainer,
	baseSection,
	Collapsible,
	type ContainerChild,
	MenuActionItem,
	MenuActionItemStyle,
	OverflowMenu,
	Separator,
	TextDisplay,
	Thumbnail,
} from "@/utils/components";

export function buildServerInfoContainer(
	guild: Guild,
	locale: Locale,
): ContainerBuilder {
	const icon = guild.iconURL({ extension: "png", size: 4096 });
	const banner = guild.bannerURL({ extension: "png", size: 4096 });

	const textChannels = guild.channels.cache.filter(
		(channel) => channel.type === ChannelType.GuildText,
	).size;
	const voiceChannels = guild.channels.cache.filter(
		(channel) => channel.type === ChannelType.GuildVoice,
	).size;
	const created = Math.floor(guild.createdTimestamp / 1000);
	const description =
		guild.description ??
		translate(locale, "serverinfo.defaultDescription", {
			members: guild.memberCount,
			text: textChannels,
			voice: voiceChannels,
		});

	const headerTexts = [
		TextDisplay(`## ${guild.name}`),
		TextDisplay(
			description
				.split("\n")
				.map((line) => `> ${line}`)
				.join("\n"),
		),
	];

	const children: ContainerChild[] = icon
		? [baseSection(headerTexts, Thumbnail(guild.name, icon))]
		: [...headerTexts];

	const link = guild.vanityURLCode
		? `https://discord.com/invite/${guild.vanityURLCode}`
		: `https://discord.com/channels/${guild.id}`;

	const menuItems = [];

	if (icon) {
		menuItems.push(
			MenuActionItem(translate(locale, "serverinfo.icon"), {
				style: MenuActionItemStyle.Link,
				url: icon,
			}),
		);
	}

	// shortcut: a server without a banner links to its icon or link; upgrade when Discord gives a default banner URL
	menuItems.push(
		MenuActionItem(translate(locale, "serverinfo.banner"), {
			style: MenuActionItemStyle.Link,
			url: banner ?? icon ?? link,
		}),
		MenuActionItem(translate(locale, "serverinfo.link"), {
			style: MenuActionItemStyle.Link,
			url: link,
		}),
	);

	children.push(
		Separator(),
		Collapsible([
			{
				label: translate(locale, "serverinfo.information"),
				expanded: true,
				components: [
					TextDisplay(
						[
							translate(locale, "serverinfo.ownerLine", {
								owner: `<@${guild.ownerId}>`,
							}),
							translate(locale, "serverinfo.membersLine", {
								members: guild.memberCount,
								roles: guild.roles.cache.size,
							}),
							translate(locale, "serverinfo.channelsLine", {
								text: textChannels,
								voice: voiceChannels,
							}),
						]
							.map((line) => `> -# ${line}`)
							.join("\n"),
					),
				],
			},
			{
				label: translate(locale, "serverinfo.general"),
				components: [
					baseSection(
						[
							TextDisplay(
								[
									translate(locale, "serverinfo.createdLine", {
										created: `<t:${created}:D> · <t:${created}:R>`,
									}),
									translate(locale, "serverinfo.idLine", { id: guild.id }),
								]
									.map((line) => `-# ${line}`)
									.join("\n"),
							),
						],
						OverflowMenu([{ components: menuItems }]),
					),
				],
			},
		]),
	);

	return baseContainer(children, Colors.White);
}
