import { Colors, type ContainerBuilder, type Guild } from "discord.js";
import { addStaffRole, removeStaffRole } from "@/services/guild";
import { baseContainer, TextDisplay } from "@/utils/core/components";

export type StaffRoleAction = "add" | "remove";

const ROLE_MENTION_OR_ID = /^(?:<@&(\d{15,20})>|(\d{15,20}))$/;

function parseRoleId(query: string): string | null {
	const match = query.trim().match(ROLE_MENTION_OR_ID);
	return match?.[1] ?? match?.[2] ?? null;
}

export async function resolveStaffRole(
	guild: Guild,
	query: string,
	allowMissing = false,
): Promise<{ id: string } | null> {
	const id = parseRoleId(query);
	if (id) {
		const cached = guild.roles.cache.get(id);
		if (cached) return cached;
		const role = await guild.roles.fetch(id).catch(() => null);
		if (role) return role;
		return allowMissing ? { id } : null;
	}

	const needle = query.trim().toLowerCase();
	if (!needle) return null;
	return (
		guild.roles.cache.find((role) => role.name.toLowerCase() === needle) ?? null
	);
}

export async function changeStaffRole(
	guildId: string,
	role: { id: string },
	action: StaffRoleAction,
	currentRoleIds: string[],
): Promise<
	{ ok: true; action: "added" | "removed" } | { ok: false; reason: string }
> {
	if (role.id === guildId) {
		return {
			ok: false,
			reason: "You cannot use the `@everyone` role as a staff role.",
		};
	}

	const hasRole = currentRoleIds.includes(role.id);
	if (action === "add" && hasRole) {
		return { ok: false, reason: `<@&${role.id}> is already a staff role.` };
	}
	if (action === "remove" && !hasRole) {
		return { ok: false, reason: `<@&${role.id}> is not a staff role.` };
	}

	if (action === "add") await addStaffRole(role.id, guildId);
	else await removeStaffRole(role.id, guildId);

	return { ok: true, action: action === "add" ? "added" : "removed" };
}

export function buildStaffRolesContainer(
	userId: string,
	roleIds: string[],
): ContainerBuilder {
	const list =
		roleIds.length > 0
			? roleIds.map((id) => `<@&${id}>`).join(" ")
			: "No staff roles are set.";

	return baseContainer(
		[
			TextDisplay(
				`<@${userId}> · **Staff Roles**\n${list}\n-# Use \`staff add (role)\` or \`staff remove (role)\` to change them.`,
			),
		],
		Colors.White,
	);
}

export function buildStaffRoleChangedContainer(
	userId: string,
	action: "added" | "removed",
	roleId: string,
): ContainerBuilder {
	return baseContainer(
		[
			TextDisplay(
				`<@${userId}> · **Staff Role** <@&${roleId}> has been **${action}**.`,
			),
		],
		Colors.White,
	);
}
