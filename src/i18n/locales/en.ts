const en = {
	"ping.description": "Check the bot latency",
	"ping.calculating": "Calculating latency...",
	"ping.title": "🏓 Pong!",
	"ping.latency": "Latency",
	"ping.api": "API",
	"ping.websocket": "My **websocket** latency is **{latency}** ms.",
	"ping.refresh": "Refresh",

	"botinfo.description": "View information about the bot",

	"language.description": "Change the bot language",
	"language.option": "Language to use",
	"language.invalid": "That language is not supported.",
	"language.current": "Current language: {language}",
	"language.updated": "Language changed to {language}.",

	"permission.dev": "This command is restricted to developers",
	"permission.admin": "This command requires Administrator permissions",
	"permission.staff": "This command requires a staff role",
	"permission.denied": "You do not have permission to use this command",

	"cooldown.command": "Wait **{seconds}s** before using this command again",
	"cooldown.interaction": "Wait **{seconds}s** before using this again",

	"error.command": "An error occurred while executing the command",
	"error.interaction": "An error occurred while processing the interaction",
	"error.guildOnly": "This command can only be used in servers.",

	"prefix.description": "View or change the server prefix",
	"prefix.set.description": "Change the server prefix",
	"prefix.set.option": "New prefix for this server",
	"prefix.current":
		"{user} · [**Guild Prefix**]({url}) for this **server** is `{prefix}`",
	"prefix.changed":
		"{user} · [**Guild Prefix**]({url}) has been **changed** to `{prefix}`",
	"prefix.mention":
		"{user} My prefix in {guild} is **{prefix}**\nChange it with `{prefix}prefix set (prefix)`",
	"prefix.support": "Support Server",
	"prefix.invalid": "Prefix must be 1-10 characters with no spaces.",
	"prefix.permission":
		"You need the Manage Server permission to change the prefix.",
	"prefix.usage": "Use `{prefix}prefix set (prefix)` to change the prefix.",

	"serverinfo.description": "View information about this server",
	"serverinfo.defaultDescription":
		"A community with {members} members, {text} text channels, and {voice} voice channels.",
	"serverinfo.information": "Information",
	"serverinfo.general": "General",
	"serverinfo.ownerLine": "**Owner:** {owner}",
	"serverinfo.membersLine": "**{members} members · {roles} roles**",
	"serverinfo.channelsLine":
		"**Text Channels:** {text} · **Voice Channels:** {voice}",
	"serverinfo.createdLine": "**Created** {created}",
	"serverinfo.idLine": "**ID**: {id}",
	"serverinfo.icon": "Icon",
	"serverinfo.banner": "Banner",
	"serverinfo.link": "Server Link",

	"userinfo.description": "View information about this user",
	"userinfo.lastSeen": "Last seen at [This Message]({link})",
	"userinfo.optionUser": "User to view",
	"userinfo.optionQuery": "User ID or username",
	"userinfo.notFound": "User not found",
	"userinfo.information": "Information",
	"userinfo.general": "General",
	"userinfo.highestRoleLine": "**Highest Role:** {role}",
	"userinfo.statusLine": "**Status:** {status}",
	"userinfo.boostingLine": "**Boosting:** {boosting}",
	"userinfo.boostingSince": "Since {since}",
	"userinfo.joinedLine": "**Joined** {joined}",
	"userinfo.createdLine": "**Account Created** {created}",
	"userinfo.idLine": "**ID**: {id}",
	"userinfo.avatar": "Avatar",
	"userinfo.banner": "Banner",
	"userinfo.profile": "Profile Link",
	"userinfo.none": "None",
	"userinfo.status.online": "Online",
	"userinfo.status.idle": "Idle",
	"userinfo.status.dnd": "Do Not Disturb",
	"userinfo.status.offline": "Offline",

	"moderation.userOption": "User to moderate",
	"moderation.userIdOption": "User ID or mention",
	"moderation.timeOption": "Timeout duration, for example 10m, 1h, or 1d",
	"ban.description": "Ban a user from the server",
	"unban.description": "Unban a user from the server",
	"mute.description": "Timeout a member in the server",
	"unmute.description": "Remove a timeout from a member",
	"moderation.banned": "-# **{user}** (`{id}`) has been banned.",
	"moderation.unbanned": "-# **{user}** (`{id}`) has been unbanned.",
	"moderation.muted": "-# **{user}** (`{id}`) has been muted for **{time}**.",
	"moderation.unmuted": "-# **{user}** (`{id}`) has been unmuted.",
	"moderation.userNotFound": "User not found.",
	"moderation.memberNotFound": "Member not found in this server.",
	"moderation.permission": "You do not have permission to moderate members.",
	"moderation.botPermission": "I do not have permission to moderate members.",
	"moderation.hierarchy":
		"I cannot moderate this member because of role hierarchy.",
	"moderation.self": "You cannot moderate yourself.",
	"moderation.owner": "I cannot moderate the server owner.",
	"moderation.invalidTime":
		"Use a time like `10m`, `1h`, or `1d`. Maximum is 28 days.",
	"moderation.notBanned": "This user is not banned.",
	"moderation.failed": "Could not moderate this user.",

	"kick.description": "Kick a member from the server",
	"softban.description": "Ban and unban a member to delete their messages",
	"moderation.kicked": "-# **{user}** (`{id}`) has been kicked.",
	"moderation.softbanned": "-# **{user}** (`{id}`) has been softbanned.",

	"moderation.reasonOption": "Reason (optional)",
	"moderation.reasonLine": "-# **Reason:** {reason}",

	"help.description": "View the command list",
	"help.placeholder": "Select a category",
	"help.category.utility": "Utility",
	"help.category.roleplay": "Roleplay",
	"help.category.moderation": "Moderation",
	"help.category.settings": "Bot Settings",
	"help.home": "Home",

	"roleplay.description": "Send a roleplay GIF",
	"roleplay.option": "User to use it on",
	"roleplay.subcommand": "Send a {action} GIF",

	"avatar.description": "View a user's avatar",
	"banner.description": "View a user's banner",
	"guildbanner.description": "View the server banner",
	"guildicon.description": "View the server icon",
	"utility.option": "User to view",
	"utility.userNotFound": "User not found.",
	"utility.noBanner": "This user has no banner.",
	"utility.noGuildBanner": "This server has no banner.",
	"utility.noGuildIcon": "This server has no icon.",
	"utility.unavailable": "Image not available.",
};

export type TranslationKey = keyof typeof en;

export default en;
