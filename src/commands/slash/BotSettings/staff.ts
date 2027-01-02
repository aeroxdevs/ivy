import {
	MessageFlags,
	PermissionFlagsBits,
	SlashCommandBuilder,
} from "discord.js";
import { getGuildConfig } from "@/services/guild";
import type { SlashCommand } from "@/types/commands";
import {
	buildStaffRoleChangedContainer,
	buildStaffRolesContainer,
	changeStaffRole,
} from "@/utils/botsettings/staff";
import { errorContainer } from "@/utils/core/components";

export default {
	data: new SlashCommandBuilder()
		.setName("staff")
		.setDescription("View or change the staff roles")
		.addSubcommand((sub) =>
			sub.setName("list").setDescription("List the staff roles"),
		)
		.addSubcommand((sub) =>
			sub
				.setName("add")
				.setDescription("Add a staff role")
				.addRoleOption((opt) =>
					opt.setName("role").setDescription("Role to add").setRequired(true),
				),
		)
		.addSubcommand((sub) =>
			sub
				.setName("remove")
				.setDescription("Remove a staff role")
				.addRoleOption((opt) =>
					opt
						.setName("role")
						.setDescription("Role to remove")
						.setRequired(true),
				),
		),

	async execute(interaction) {
		const replyError = (description: string) =>
			interaction.reply({
				components: [errorContainer(description)],
				flags: MessageFlags.IsComponentsV2,
			});

		if (!interaction.guildId || !interaction.guild) {
			await replyError("This command can only be used in servers.");
			return;
		}

		const subcommand = interaction.options.getSubcommand() as
			| "list"
			| "add"
			| "remove";
		const current = await getGuildConfig(interaction.guildId);

		if (subcommand === "list") {
			await interaction.reply({
				components: [
					buildStaffRolesContainer(interaction.user.id, current.staffRoleIds),
				],
				flags: MessageFlags.IsComponentsV2,
			});
			return;
		}

		if (!interaction.memberPermissions?.has(PermissionFlagsBits.ManageGuild)) {
			await replyError(
				"You need the Manage Server permission to change staff roles.",
			);
			return;
		}

		const role = interaction.options.getRole("role", true);
		const result = await changeStaffRole(
			interaction.guildId,
			role,
			subcommand,
			current.staffRoleIds,
		);
		if (!result.ok) {
			await replyError(result.reason);
			return;
		}

		await interaction.reply({
			components: [
				buildStaffRoleChangedContainer(
					interaction.user.id,
					result.action,
					role.id,
				),
			],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies SlashCommand;
