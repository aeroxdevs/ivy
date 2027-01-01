import { EmbedBuilder, MessageFlags, SlashCommandBuilder } from "discord.js";
import { getLastMessageUrl, resolveUser } from "@/services/userinfo";
import type { SlashCommand } from "@/types/commands";
import { buildUserInfoContainer } from "@/utils/utility/userinfo";

export default {
	data: new SlashCommandBuilder()
		.setName("userinfo")
		.setDescription("View information about this user")
		.addUserOption((option) =>
			option.setName("user").setDescription("User to view"),
		)
		.addStringOption((option) =>
			option.setName("query").setDescription("User ID or username"),
		),

	async execute(interaction, client) {
		if (!interaction.guild) {
			await interaction.reply({
				embeds: [
					new EmbedBuilder()
						.setColor("Red")
						.setDescription("This command can only be used in servers."),
				],
			});
			return;
		}

		const query =
			interaction.options.getUser("user") ??
			interaction.options.getString("query") ??
			interaction.user;
		const resolved = await resolveUser(client, interaction.guild, query);

		if (!resolved) {
			await interaction.reply({
				embeds: [
					new EmbedBuilder().setColor("Red").setDescription("User not found"),
				],
			});
			return;
		}

		const lastMessageUrl = resolved.member
			? await getLastMessageUrl(interaction.guild.id, resolved.user.id)
			: null;

		await interaction.reply({
			components: [buildUserInfoContainer({ ...resolved, lastMessageUrl })],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies SlashCommand;
