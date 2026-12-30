import { EmbedBuilder, MessageFlags } from "discord.js";
import { type TranslationKey, translate } from "@/i18n";
import { resolveLocale } from "@/services/locale";
import { checkCooldown, hasPermission } from "@/services/permissions";
import type { Event } from "@/types/events";
import logger from "@/utils/logger";

const PERMISSION_KEYS: Record<string, TranslationKey | null> = {
	dev: "permission.dev",
	admin: "permission.admin",
	staff: "permission.staff",
	member: null,
};

const DEFER_MODES: Record<string, "public" | "ephemeral"> = {
	purge: "ephemeral",
	slowmode: "public",
	lock: "public",
	unlock: "public",
	hide: "public",
	unhide: "public",
	nick: "public",
	role: "public",
};

export default {
	async execute(interaction, client) {
		if (!interaction.isChatInputCommand()) return;

		const command = client.slashCommands.get(interaction.commandName);
		if (!command) return;

		const deferMode = DEFER_MODES[interaction.commandName];
		if (deferMode) {
			await interaction.deferReply(
				deferMode === "ephemeral"
					? { flags: MessageFlags.Ephemeral }
					: undefined,
			);
		}

		const locale = await resolveLocale(interaction.guildId);

		const allowed = await hasPermission(interaction, command.permission);
		if (!allowed) {
			const embed = new EmbedBuilder()
				.setColor("Red")
				.setDescription(
					translate(
						locale,
						PERMISSION_KEYS[command.permission] ?? "permission.denied",
					),
				);
			if (interaction.deferred) {
				await interaction.editReply({ embeds: [embed] });
			} else {
				await interaction.reply({ embeds: [embed] });
			}
			return;
		}

		const remaining = checkCooldown({
			command: interaction.commandName,
			userId: interaction.user.id,
			guildId: interaction.guildId,
			cooldown: command.cooldown,
		});
		if (remaining) {
			const embed = new EmbedBuilder()
				.setColor("Yellow")
				.setDescription(
					translate(locale, "cooldown.command", { seconds: remaining }),
				);
			if (interaction.deferred) {
				await interaction.editReply({ embeds: [embed] });
			} else {
				await interaction.reply({ embeds: [embed] });
			}
			return;
		}

		try {
			await command.execute(interaction, client);
		} catch (error) {
			logger.error("Slash command failed", {
				command: interaction.commandName,
				user: interaction.user.tag,
				message: error instanceof Error ? error.message : "Unknown error",
				at:
					error instanceof Error
						? (error.stack?.split("\n")[1]?.match(/([^/]+:\d+:\d+)/)?.[1] ??
							"unknown")
						: "unknown",
			});

			const embed = new EmbedBuilder()
				.setColor("Red")
				.setDescription(translate(locale, "error.command"));

			const reply = { embeds: [embed] };
			if (interaction.deferred) {
				await interaction.editReply(reply);
			} else if (interaction.replied) {
				await interaction.followUp(reply);
			} else {
				await interaction.reply(reply);
			}
		}
	},
} satisfies Event<"interactionCreate">;
