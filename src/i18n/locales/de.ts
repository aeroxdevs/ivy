import type { TranslationKey } from "./en";

const de: Record<TranslationKey, string> = {
	"ping.description": "Zeigt die Latenz des Bots",
	"ping.calculating": "Latenz wird berechnet...",
	"ping.title": "🏓 Pong!",
	"ping.latency": "Latenz",
	"ping.api": "API",
	"ping.websocket": "Meine **Websocket**-Latenz beträgt **{latency}** ms.",
	"ping.refresh": "Aktualisieren",

	"botinfo.description": "Informationen über den Bot anzeigen",

	"language.description": "Ändert die Sprache des Bots",
	"language.option": "Zu verwendende Sprache",
	"language.invalid": "Diese Sprache wird nicht unterstützt.",
	"language.current": "Aktuelle Sprache: {language}",
	"language.updated": "Sprache auf {language} geändert.",

	"permission.dev": "Dieser Befehl ist nur für Entwickler",
	"permission.admin": "Dieser Befehl erfordert Administratorrechte",
	"permission.staff": "Dieser Befehl erfordert eine Team-Rolle",
	"permission.denied": "Du hast keine Berechtigung, diesen Befehl zu nutzen",

	"cooldown.command":
		"Warte **{seconds}s**, bevor du diesen Befehl erneut nutzt",
	"cooldown.interaction": "Warte **{seconds}s**, bevor du es erneut versuchst",

	"error.command": "Beim Ausführen des Befehls ist ein Fehler aufgetreten",
	"error.interaction":
		"Beim Verarbeiten der Interaktion ist ein Fehler aufgetreten",
	"error.guildOnly": "Dieser Befehl kann nur auf Servern genutzt werden.",

	"prefix.description": "Server-Präfix ansehen oder ändern",
	"prefix.set.description": "Das Server-Präfix ändern",
	"prefix.set.option": "Neues Präfix für diesen Server",
	"prefix.current":
		"{user} · [**Guild Prefix**]({url}) für diesen **Server** ist `{prefix}`",
	"prefix.changed":
		"{user} · [**Guild Prefix**]({url}) wurde auf `{prefix}` **geändert**",
	"prefix.mention":
		"{user} Mein Präfix auf {guild} ist **{prefix}**\nÄndere es mit `{prefix}prefix set (prefix)`",
	"prefix.support": "Support-Server",
	"prefix.invalid":
		"Das Präfix muss 1–10 Zeichen lang sein und darf keine Leerzeichen enthalten.",
	"prefix.permission":
		"Du brauchst die Berechtigung „Server verwalten“, um das Präfix zu ändern.",
	"prefix.usage":
		"Nutze `{prefix}prefix set (prefix)`, um das Präfix zu ändern.",

	"serverinfo.description": "Serverinformationen anzeigen",
	"serverinfo.defaultDescription":
		"Eine Community mit {members} Mitgliedern, {text} Textkanälen und {voice} Sprachkanälen.",
	"serverinfo.information": "Information",
	"serverinfo.general": "Allgemein",
	"serverinfo.ownerLine": "**Inhaber:** {owner}",
	"serverinfo.membersLine": "**{members} Mitglieder · {roles} Rollen**",
	"serverinfo.channelsLine":
		"**Textkanäle:** {text} · **Sprachkanäle:** {voice}",
	"serverinfo.createdLine": "**Erstellt** {created}",
	"serverinfo.idLine": "**ID**: {id}",
	"serverinfo.icon": "Icon",
	"serverinfo.banner": "Banner",
	"serverinfo.link": "Server-Link",

	"userinfo.description": "Benutzerinformationen anzeigen",
	"userinfo.lastSeen": "Zuletzt gesehen bei [Dieser Nachricht]({link})",
	"userinfo.optionUser": "Anzuzeigender Benutzer",
	"userinfo.optionQuery": "Benutzer-ID oder Benutzername",
	"userinfo.notFound": "Benutzer nicht gefunden",
	"userinfo.information": "Information",
	"userinfo.general": "Allgemein",
	"userinfo.highestRoleLine": "**Höchste Rolle:** {role}",
	"userinfo.statusLine": "**Status:** {status}",
	"userinfo.boostingLine": "**Boostend:** {boosting}",
	"userinfo.boostingSince": "Seit {since}",
	"userinfo.joinedLine": "**Beigetreten** {joined}",
	"userinfo.createdLine": "**Konto erstellt** {created}",
	"userinfo.idLine": "**ID**: {id}",
	"userinfo.avatar": "Avatar",
	"userinfo.banner": "Banner",
	"userinfo.profile": "Profil-Link",
	"userinfo.none": "Keine",
	"userinfo.status.online": "Online",
	"userinfo.status.idle": "Abwesend",
	"userinfo.status.dnd": "Bitte nicht stören",
	"userinfo.status.offline": "Offline",

	"moderation.userOption": "Zu moderierender Benutzer",
	"moderation.userIdOption": "Benutzer-ID oder Erwähnung",
	"moderation.timeOption": "Timeout-Dauer, zum Beispiel 10m, 1h oder 1d",
	"ban.description": "Bannt einen Benutzer vom Server",
	"unban.description": "Entbannt einen Benutzer vom Server",
	"mute.description": "Gibt einem Mitglied einen Timeout auf dem Server",
	"unmute.description": "Hebt den Timeout eines Mitglieds auf",
	"moderation.banned": "-# **{user}** (`{id}`) wurde gebannt.",
	"moderation.unbanned": "-# **{user}** (`{id}`) wurde entbannt.",
	"moderation.muted":
		"-# **{user}** (`{id}`) wurde für **{time}** stummgeschaltet.",
	"moderation.unmuted": "-# **{user}** (`{id}`) wurde entstummt.",
	"moderation.userNotFound": "Benutzer nicht gefunden.",
	"moderation.memberNotFound": "Mitglied auf diesem Server nicht gefunden.",
	"moderation.permission":
		"Du hast keine Berechtigung, Mitglieder zu moderieren.",
	"moderation.botPermission":
		"Ich habe keine Berechtigung, Mitglieder zu moderieren.",
	"moderation.hierarchy":
		"Ich kann dieses Mitglied wegen der Rollenhierarchie nicht moderieren.",
	"moderation.self": "Du kannst dich nicht selbst moderieren.",
	"moderation.owner": "Ich kann den Serverinhaber nicht moderieren.",
	"moderation.invalidTime":
		"Nutze eine Zeit wie `10m`, `1h` oder `1d`. Maximal 28 Tage.",
	"moderation.notBanned": "Dieser Benutzer ist nicht gebannt.",
	"moderation.failed": "Dieser Benutzer konnte nicht moderiert werden.",

	"kick.description": "Entfernt ein Mitglied vom Server",
	"softban.description":
		"Bannt und entbannt ein Mitglied, um seine Nachrichten zu löschen",
	"moderation.kicked": "-# **{user}** (`{id}`) wurde gekickt.",
	"moderation.softbanned": "-# **{user}** (`{id}`) wurde softgebannt.",

	"purge.description": "Delete up to 100 recent messages",
	"purge.amountOption": "Number of messages to delete (1-100)",
	"slowmode.description": "Set channel slowmode duration",
	"slowmode.timeOption": "Duration like 0, off, 10s, 5m, or 1h (max 6h)",
	"lock.description": "Lock the current channel for @everyone",
	"unlock.description": "Unlock the current channel for @everyone",
	"hide.description": "Hide the current channel from @everyone",
	"unhide.description": "Unhide the current channel from @everyone",
	"nick.description": "Change or reset a member's nickname",
	"nick.nameOption": "New nickname (leave empty to reset)",
	"role.description": "Add or remove a role from a member",
	"role.roleOption": "Role to toggle",
	"moderation.purged": "-# Deleted **{count}** message(s).",
	"moderation.invalidAmount": "Enter a number between `1` and `100`.",
	"moderation.noMessages":
		"No deletable messages found (messages older than 14 days cannot be bulk deleted).",
	"moderation.slowmodeSet": "-# Slowmode set to **{time}**.",
	"moderation.slowmodeOff": "-# Slowmode disabled.",
	"moderation.invalidSlowmode":
		"Use `0`, `off`, or a time like `10s`, `5m`, or `1h`. Maximum is 6 hours.",
	"moderation.locked": "-# Channel locked for `@everyone`.",
	"moderation.unlocked": "-# Channel unlocked for `@everyone`.",
	"moderation.hidden": "-# Channel hidden from `@everyone`.",
	"moderation.unhidden": "-# Channel unhidden for `@everyone`.",
	"moderation.channelUnsupported":
		"This command cannot be used in this channel type.",
	"moderation.nickChanged": "-# Changed **{user}**'s nickname to **{nick}**.",
	"moderation.nickCleared": "-# Reset **{user}**'s nickname.",
	"moderation.nickTooLong": "Nickname must be 32 characters or fewer.",
	"moderation.roleAdded": "-# Added {role} to **{user}**.",
	"moderation.roleRemoved": "-# Removed {role} from **{user}**.",
	"moderation.roleNotFound": "Role not found.",
	"moderation.roleEveryone": "You cannot modify the `@everyone` role.",
	"moderation.roleManaged":
		"I cannot assign or remove a managed integration role.",
	"moderation.roleHierarchy":
		"I cannot manage this role because of role hierarchy.",
	"moderation.reasonOption": "Grund (optional)",
	"moderation.reasonLine": "-# **Grund:** {reason}",

	"help.description": "Befehlsliste anzeigen",
	"help.placeholder": "Wähle eine Kategorie",
	"help.category.utility": "Dienstprogramme",
	"help.category.roleplay": "Rollenspiel",
	"help.category.moderation": "Moderation",
	"help.category.settings": "Bot-Einstellungen",
	"help.home": "Start",

	"roleplay.description": "Sende ein Rollenspiel-GIF",
	"roleplay.option": "Benutzer, auf den es angewendet wird",
	"roleplay.subcommand": "Sende ein {action}-GIF",

	"avatar.description": "Avatar eines Benutzers anzeigen",
	"banner.description": "Banner eines Benutzers anzeigen",
	"guildbanner.description": "Server-Banner anzeigen",
	"guildicon.description": "Server-Symbol anzeigen",
	"utility.option": "Anzuzeigender Benutzer",
	"utility.userNotFound": "Benutzer nicht gefunden.",
	"utility.noBanner": "Dieser Benutzer hat kein Banner.",
	"utility.noGuildBanner": "Dieser Server hat kein Banner.",
	"utility.noGuildIcon": "Dieser Server hat kein Symbol.",
	"utility.unavailable": "Bild nicht verfügbar.",
};

export default de;
