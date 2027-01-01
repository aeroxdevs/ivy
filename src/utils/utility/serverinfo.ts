import {
	ChannelType,
	Colors,
	type ContainerBuilder,
	type Guild,
} from "discord.js";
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
} from "@/utils/core/components";

export function buildServerInfoContainer(guild: Guild): ContainerBuilder {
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
		`A community with ${guild.memberCount} members, ${textChannels} text channels, and ${voiceChannels} voice channels.`;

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
			MenuActionItem("Icon", {
				style: MenuActionItemStyle.Link,
				url: icon,
			}),
		);
	}

	// shortcut: a server without a banner links to its icon or link; upgrade when Discord gives a default banner URL
	menuItems.push(
		MenuActionItem("Banner", {
			style: MenuActionItemStyle.Link,
			url: banner ?? icon ?? link,
		}),
		MenuActionItem("Server Link", {
			style: MenuActionItemStyle.Link,
			url: link,
		}),
	);

	children.push(
		Separator(),
		Collapsible([
			{
				label: "Information",
				expanded: true,
				components: [
					TextDisplay(
						[
							`**Owner:** <@${guild.ownerId}>`,
							`**${guild.memberCount} members · ${guild.roles.cache.size} roles**`,
							`**Text Channels:** ${textChannels} · **Voice Channels:** ${voiceChannels}`,
						]
							.map((line) => `> -# ${line}`)
							.join("\n"),
					),
				],
			},
			{
				label: "General",
				components: [
					baseSection(
						[
							TextDisplay(
								[
									`**Created** <t:${created}:D> · <t:${created}:R>`,
									`**ID**: ${guild.id}`,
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
