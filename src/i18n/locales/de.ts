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

	"purge.description": "Bis zu 100 aktuelle Nachrichten löschen",
	"purge.amountOption": "Anzahl der zu löschenden Nachrichten (1-100)",
	"slowmode.description": "Langsammodus für den Kanal festlegen",
	"slowmode.timeOption": "Dauer wie 0, off, 10s, 5m oder 1h (max. 6h)",
	"lock.description": "Den aktuellen Kanal für @everyone sperren",
	"unlock.description": "Den aktuellen Kanal für @everyone entsperren",
	"hide.description": "Den aktuellen Kanal vor @everyone verbergen",
	"unhide.description": "Den aktuellen Kanal für @everyone sichtbar machen",
	"nick.description": "Den Spitznamen eines Mitglieds ändern oder zurücksetzen",
	"nick.nameOption": "Neuer Spitzname (leer lassen zum Zurücksetzen)",
	"role.description": "Einem Mitglied eine Rolle hinzufügen oder entfernen",
	"role.roleOption": "Rolle zum Umschalten",
	"moderation.purged": "-# **{count}** Nachricht(en) gelöscht.",
	"moderation.invalidAmount": "Gib eine Zahl zwischen `1` und `100` ein.",
	"moderation.noMessages":
		"Keine löschbaren Nachrichten gefunden (Nachrichten älter als 14 Tage können nicht per Massenlöschung entfernt werden).",
	"moderation.slowmodeSet": "-# Langsammodus auf **{time}** gesetzt.",
	"moderation.slowmodeOff": "-# Langsammodus deaktiviert.",
	"moderation.invalidSlowmode":
		"Verwende `0`, `off` oder eine Zeit wie `10s`, `5m` oder `1h`. Maximum ist 6 Stunden.",
	"moderation.locked": "-# Kanal für `@everyone` gesperrt.",
	"moderation.unlocked": "-# Kanal für `@everyone` entsperrt.",
	"moderation.hidden": "-# Kanal vor `@everyone` verborgen.",
	"moderation.unhidden": "-# Kanal für `@everyone` wieder sichtbar gemacht.",
	"moderation.channelUnsupported":
		"Dieser Befehl kann in diesem Kanaltyp nicht verwendet werden.",
	"moderation.nickChanged":
		"-# Spitzname von **{user}** zu **{nick}** geändert.",
	"moderation.nickCleared": "-# Spitzname von **{user}** zurückgesetzt.",
	"moderation.nickTooLong": "Der Spitzname darf maximal 32 Zeichen lang sein.",
	"moderation.roleAdded": "-# {role} zu **{user}** hinzugefügt.",
	"moderation.roleRemoved": "-# {role} von **{user}** entfernt.",
	"moderation.roleNotFound": "Rolle nicht gefunden.",
	"moderation.roleEveryone": "Du kannst die Rolle `@everyone` nicht ändern.",
	"moderation.roleManaged":
		"Ich kann keine verwaltete Integrationsrolle zuweisen oder entfernen.",
	"moderation.roleHierarchy":
		"Ich kann diese Rolle wegen der Rollenhierarchie nicht verwalten.",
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
