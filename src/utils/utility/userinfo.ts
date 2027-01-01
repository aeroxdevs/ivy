import { Colors, type ContainerBuilder } from "discord.js";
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
} from "@/utils/core/components";

export function buildUserInfoContainer({
	user,
	member,
	lastMessageUrl,
}: UserInfoTarget): ContainerBuilder {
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
			TextDisplay(`> Last seen at [This Message](${lastMessageUrl})`),
		);
	}

	const highestRole = member?.roles.highest;
	const role =
		highestRole && highestRole.id !== member?.guild.id
			? `<@&${highestRole.id}>`
			: "None";

	const boosting = member?.premiumSince
		? `Since <t:${Math.floor(member.premiumSince.getTime() / 1000)}:R>`
		: "None";

	const joined = member?.joinedTimestamp
		? `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>`
		: "None";

	const menuItems = [
		MenuActionItem("Avatar", {
			style: MenuActionItemStyle.Link,
			url: avatar,
		}),
		// shortcut: a user without a profile banner links to their avatar; upgrade when Discord gives a default banner URL
		MenuActionItem("Banner", {
			style: MenuActionItemStyle.Link,
			url: banner ?? avatar,
		}),
		MenuActionItem("Profile Link", {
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
					label: "Information",
					expanded: false,
					components: [
						TextDisplay(
							[
								`**Highest Role:** ${role}`,
								`**Boosting:** ${boosting}`,
								`**Joined** ${joined}`,
							]
								.map((line) => `> -# ${line}`)
								.join("\n"),
						),
					],
				},
				{
					label: "General",
					expanded: true,
					components: [
						baseSection(
							[
								TextDisplay(
									[
										`**Account Created** <t:${created}:D> · <t:${created}:R>`,
										`**ID**: ${user.id}`,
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
