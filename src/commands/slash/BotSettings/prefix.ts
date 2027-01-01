import {
	EmbedBuilder,
	MessageFlags,
	PermissionFlagsBits,
	SlashCommandBuilder,
} from "discord.js";
import { changePrefix, resolvePrefix } from "@/services/prefix";
import type { SlashCommand } from "@/types/commands";
import {
	buildPrefixChangedContainer,
	buildPrefixInfoContainer,
} from "@/utils/botsettings/prefix";
import { PREFIX_PATTERN } from "@/utils/botsettings/prefixValidation";

export default {
	data: new SlashCommandBuilder()
		.setName("prefix")
		.setDescription("View or change the server prefix")
		.addSubcommand((sub) =>
			sub
				.setName("set")
				.setDescription("Change the server prefix")
				.addStringOption((opt) =>
					opt
						.setName("prefix")
						.setDescription("New prefix for this server")
						.setRequired(true),
				),
		),

	async execute(interaction) {
		if (!interaction.guildId) {
			await interaction.reply({
				embeds: [
					new EmbedBuilder()
						.setColor("Red")
						.setDescription("This command can only be used in servers."),
				],
			});
			return;
		}

		if (interaction.options.getSubcommand(false) === "set") {
			if (
				!interaction.memberPermissions?.has(PermissionFlagsBits.ManageGuild)
			) {
				await interaction.reply({
					embeds: [
						new EmbedBuilder()
							.setColor("Red")
							.setDescription(
								"You need the Manage Server permission to change the prefix.",
							),
					],
				});
				return;
			}

			const value = interaction.options.getString("prefix", true);

			if (!PREFIX_PATTERN.test(value)) {
				await interaction.reply({
					embeds: [
						new EmbedBuilder()
							.setColor("Red")
							.setDescription("Prefix must be 1-10 characters with no spaces."),
					],
				});
				return;
			}

			await changePrefix(value, interaction.guildId);
			await interaction.reply({
				components: [buildPrefixChangedContainer(interaction.user.id, value)],
				flags: MessageFlags.IsComponentsV2,
			});
			return;
		}

		const current = await resolvePrefix(interaction.guildId);
		await interaction.reply({
			components: [buildPrefixInfoContainer(interaction.user.id, current)],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies SlashCommand;
