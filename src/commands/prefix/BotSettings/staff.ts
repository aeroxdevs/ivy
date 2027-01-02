import { MessageFlags, PermissionFlagsBits } from "discord.js";
import { getGuildConfig } from "@/services/guild";
import type { PrefixCommand } from "@/types/commands";
import {
	buildStaffRoleChangedContainer,
	buildStaffRolesContainer,
	changeStaffRole,
	resolveStaffRole,
} from "@/utils/botsettings/staff";
import { errorContainer } from "@/utils/core/components";

export default {
	async execute(message, args) {
		if (!message.guildId || !message.guild) return;

		const current = await getGuildConfig(message.guildId);

		const replyError = (description: string) =>
			message.reply({
				components: [errorContainer(description)],
				flags: MessageFlags.IsComponentsV2,
			});

		const action = args[0]?.toLowerCase();

		if (action !== "add" && action !== "remove") {
			await message.reply({
				components: [
					buildStaffRolesContainer(message.author.id, current.staffRoleIds),
				],
				flags: MessageFlags.IsComponentsV2,
			});
			return;
		}

		if (!message.member?.permissions.has(PermissionFlagsBits.ManageGuild)) {
			await replyError(
				"You need the Manage Server permission to change staff roles.",
			);
			return;
		}

		// A deleted role is not in the guild, so removal can fall back to its ID.
		const role = await resolveStaffRole(
			message.guild,
			args.slice(1).join(" "),
			action === "remove",
		);
		if (!role) {
			await replyError("Role not found.");
			return;
		}

		const result = await changeStaffRole(
			message.guildId,
			role,
			action,
			current.staffRoleIds,
		);
		if (!result.ok) {
			await replyError(result.reason);
			return;
		}

		await message.reply({
			components: [
				buildStaffRoleChangedContainer(
					message.author.id,
					result.action,
					role.id,
				),
			],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies PrefixCommand;
