import fs from "node:fs";
import path from "node:path";
import {
	type Client,
	Colors,
	type ContainerBuilder,
	escapeMarkdown,
} from "discord.js";
import { SUPPORT_SERVER_URL } from "@/utils/botsettings/prefix";
import {
	baseContainer,
	baseSection,
	MenuActionItem,
	MenuActionItemStyle,
	OverflowMenu,
	Separator,
	TextDisplay,
	Thumbnail,
	ThumbnailSize,
} from "@/utils/core/components";
import { SOURCE_CODE_URL } from "@/utils/utility/help";

interface PackageInfo {
	version?: string;
	dependencies?: Record<string, string>;
}

function cleanVersion(value: string | undefined): string | null {
	if (!value) return null;
	const match = value.match(/\d+(?:\.\d+)*(?:[-+][\w.-]+)?/);
	return match?.[0] ?? null;
}

function readPackage(): PackageInfo {
	try {
		return JSON.parse(
			fs.readFileSync(path.join(process.cwd(), "package.json"), "utf8"),
		);
	} catch {
		return {};
	}
}

export function buildBotInfoContainer(client: Client): ContainerBuilder {
	const user = client.user;
	if (!user) throw new Error("Client user is not ready");

	const name = escapeMarkdown(user.displayName ?? user.username);
	const avatar = user.displayAvatarURL({ extension: "png", size: 1024 });
	const packageInfo = readPackage();
	const version = cleanVersion(packageInfo.version) ?? "0.0.0";
	const discordVersion =
		cleanVersion(packageInfo.dependencies?.["discord.js"]) ?? "unknown";
	const created = Math.floor(user.createdTimestamp / 1000);

	const stats = [
		`> **Users** \`${client.users.cache.size}\``,
		`> **Servers** \`${client.guilds.cache.size}\``,
		`> **Created** <t:${created}:R>`,
	].join("\n");

	return baseContainer(
		[
			baseSection(
				[
					TextDisplay(
						`## ${name}\n-# **Developed and maintained by [Team Aerox](${SUPPORT_SERVER_URL})**`,
					),
				],
				Thumbnail(`${name} avatar`, avatar, ThumbnailSize.Medium),
			),
			Separator(),
			baseSection(
				[TextDisplay("### Information"), TextDisplay(stats)],
				OverflowMenu([
					{
						label: "Links",
						components: [
							MenuActionItem("Source Code", {
								style: MenuActionItemStyle.Link,
								url: SOURCE_CODE_URL,
							}),
							MenuActionItem("Support Server", {
								style: MenuActionItemStyle.Link,
								url: SUPPORT_SERVER_URL,
							}),
						],
					},
				]),
			),
			Separator(),
			TextDisplay(
				`-# version ${version} · built with discord.js v${discordVersion}`,
			),
		],
		Colors.White,
	);
}
