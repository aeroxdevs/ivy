import { Colors, type ContainerBuilder } from "discord.js";
import { type Locale, translate } from "@/i18n";
import type { UserInfoTarget } from "@/services/userinfo";
import {
	baseContainer,
	baseSection,
	Collapsible,
	MenuActionItem,
	MenuActionItemStyle,
	OverflowMenu,
	Separator,
	TextDisplay,
	Thumbnail,
} from "@/utils/components";

export function buildUserInfoContainer(
	{ user, member, lastMessageUrl }: UserInfoTarget,
	locale: Locale,
): ContainerBuilder {
	const avatar = user.displayAvatarURL({ extension: "png", size: 4096 });
	const banner = user.bannerURL({ extension: "png", size: 4096 });

	const created = Math.floor(user.createdTimestamp / 1000);
	const profileUrl = `https://discord.com/users/${user.id}`;
	const displayName = (member?.displayName ?? user.displayName).replace(
		/[[\]]/g,
		"\\$&",
	);

	const header = [
		TextDisplay(`## [${displayName}](${profileUrl}) (@${user.username})`),
	];
	if (lastMessageUrl) {
		header.push(
			TextDisplay(
				`> ${translate(locale, "userinfo.lastSeen", { link: lastMessageUrl })}`,
			),
		);
	}

	const highestRole = member?.roles.highest;
	const role =
		highestRole && highestRole.id !== member?.guild.id
			? `<@&${highestRole.id}>`
			: translate(locale, "userinfo.none");

	const boosting = member?.premiumSince
		? translate(locale, "userinfo.boostingSince", {
				since: `<t:${Math.floor(member.premiumSince.getTime() / 1000)}:R>`,
			})
		: translate(locale, "userinfo.none");

	const joined = member?.joinedTimestamp
		? `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>`
		: translate(locale, "userinfo.none");

	const menuItems = [
		MenuActionItem(translate(locale, "userinfo.avatar"), {
			style: MenuActionItemStyle.Link,
			url: avatar,
		}),
		// shortcut: a user without a profile banner links to their avatar; upgrade when Discord gives a default banner URL
		MenuActionItem(translate(locale, "userinfo.banner"), {
			style: MenuActionItemStyle.Link,
			url: banner ?? avatar,
		}),
		MenuActionItem(translate(locale, "userinfo.profile"), {
			style: MenuActionItemStyle.Link,
			url: profileUrl,
		}),
	];

	return baseContainer(
		[
			baseSection(header, Thumbnail(user.username, avatar)),
			Separator(),
			Collapsible([
				{
					label: translate(locale, "userinfo.information"),
					expanded: false,
					components: [
						TextDisplay(
							[
								translate(locale, "userinfo.highestRoleLine", { role }),
								translate(locale, "userinfo.boostingLine", { boosting }),
								translate(locale, "userinfo.joinedLine", { joined }),
							]
								.map((line) => `> -# ${line}`)
								.join("\n"),
						),
					],
				},
				{
					label: translate(locale, "userinfo.general"),
					expanded: true,
					components: [
						baseSection(
							[
								TextDisplay(
									[
										translate(locale, "userinfo.createdLine", {
											created: `<t:${created}:D> · <t:${created}:R>`,
										}),
										translate(locale, "userinfo.idLine", { id: user.id }),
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
		],
		Colors.White,
	);
}
