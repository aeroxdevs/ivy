import type { TranslationKey } from "./en";

const pl: Record<TranslationKey, string> = {
	"ping.description": "Pokazuje opóźnienie bota",
	"ping.calculating": "Obliczanie opóźnienia...",
	"ping.title": "🏓 Pong!",
	"ping.latency": "Opóźnienie",
	"ping.api": "API",
	"ping.websocket": "Moje opóźnienie **websocket** wynosi **{latency}** ms.",
	"ping.refresh": "Odśwież",

	"botinfo.description": "Wyświetla informacje o bocie",

	"language.description": "Zmienia język bota",
	"language.option": "Język do użycia",
	"language.invalid": "Ten język nie jest obsługiwany.",
	"language.current": "Aktualny język: {language}",
	"language.updated": "Język zmieniony na {language}.",

	"permission.dev": "Ta komenda jest tylko dla deweloperów",
	"permission.admin": "Ta komenda wymaga uprawnień administratora",
	"permission.staff": "Ta komenda wymaga roli personelu",
	"permission.denied": "Nie masz uprawnień do użycia tej komendy",

	"cooldown.command":
		"Poczekaj **{seconds}s** przed ponownym użyciem tej komendy",
	"cooldown.interaction": "Poczekaj **{seconds}s** przed kolejną próbą",

	"error.command": "Wystąpił błąd podczas wykonywania komendy",
	"error.interaction": "Wystąpił błąd podczas obsługi interakcji",
	"error.guildOnly": "Tej komendy można używać tylko na serwerze.",

	"prefix.description": "Wyświetla lub zmienia prefiks serwera",
	"prefix.set.description": "Zmienia prefiks serwera",
	"prefix.set.option": "Nowy prefiks dla tego serwera",
	"prefix.current":
		"{user} · [**Guild Prefix**]({url}) dla tego **serwera** to `{prefix}`",
	"prefix.changed":
		"{user} · [**Guild Prefix**]({url}) został **zmieniony** na `{prefix}`",
	"prefix.mention":
		"{user} Mój prefiks na {guild} to **{prefix}**\nZmień go za pomocą `{prefix}prefix set (prefix)`",
	"prefix.support": "Serwer wsparcia",
	"prefix.invalid": "Prefiks musi mieć 1-10 znaków i nie może zawierać spacji.",
	"prefix.permission":
		"Do zmiany prefiksu potrzebujesz uprawnienia Zarządzanie serwerem.",
	"prefix.usage": "Użyj `{prefix}prefix set (prefix)`, aby zmienić prefiks.",

	"serverinfo.description": "Wyświetla informacje o tym serwerze",
	"serverinfo.defaultDescription":
		"Społeczność z {members} członkami, {text} kanałami tekstowymi i {voice} kanałami głosowymi.",
	"serverinfo.information": "Informacje",
	"serverinfo.general": "Ogólne",
	"serverinfo.ownerLine": "**Właściciel:** {owner}",
	"serverinfo.membersLine": "**{members} członków · {roles} ról**",
	"serverinfo.channelsLine":
		"**Kanały tekstowe:** {text} · **Kanały głosowe:** {voice}",
	"serverinfo.createdLine": "**Utworzono** {created}",
	"serverinfo.idLine": "**ID**: {id}",
	"serverinfo.icon": "Ikona",
	"serverinfo.banner": "Baner",
	"serverinfo.link": "Link serwera",

	"userinfo.description": "Wyświetla informacje o tym użytkowniku",
	"userinfo.lastSeen": "Ostatnio widziany pod [tą wiadomością]({link})",
	"userinfo.optionUser": "Użytkownik do wyświetlenia",
	"userinfo.optionQuery": "ID lub nazwa użytkownika",
	"userinfo.notFound": "Nie znaleziono użytkownika",
	"userinfo.information": "Informacje",
	"userinfo.general": "Ogólne",
	"userinfo.highestRoleLine": "**Najwyższa rola:** {role}",
	"userinfo.statusLine": "**Status:** {status}",
	"userinfo.boostingLine": "**Ulepsza serwer:** {boosting}",
	"userinfo.boostingSince": "Od {since}",
	"userinfo.joinedLine": "**Dołączył** {joined}",
	"userinfo.createdLine": "**Konto utworzono** {created}",
	"userinfo.idLine": "**ID**: {id}",
	"userinfo.avatar": "Awatar",
	"userinfo.banner": "Baner",
	"userinfo.profile": "Link do profilu",
	"userinfo.none": "Brak",
	"userinfo.status.online": "Online",
	"userinfo.status.idle": "Nieaktywny",
	"userinfo.status.dnd": "Nie przeszkadzać",
	"userinfo.status.offline": "Offline",

	"moderation.userOption": "Użytkownik do moderowania",
	"moderation.userIdOption": "ID lub wzmianka użytkownika",
	"moderation.timeOption": "Czas wyciszenia, np. 10m, 1h lub 1d",
	"ban.description": "Banuje użytkownika na serwerze",
	"unban.description": "Odbanowuje użytkownika na serwerze",
	"mute.description": "Wycisza członka serwera na czas",
	"unmute.description": "Zdejmuje wyciszenie z członka",
	"moderation.banned": "-# **{user}** (`{id}`) został zbanowany.",
	"moderation.unbanned": "-# **{user}** (`{id}`) został odbanowany.",
	"moderation.muted": "-# **{user}** (`{id}`) został wyciszony na **{time}**.",
	"moderation.unmuted": "-# **{user}** (`{id}`) nie jest już wyciszony.",
	"moderation.userNotFound": "Nie znaleziono użytkownika.",
	"moderation.memberNotFound": "Nie znaleziono członka na tym serwerze.",
	"moderation.permission": "Nie masz uprawnień do moderowania członków.",
	"moderation.botPermission": "Nie mam uprawnień do moderowania członków.",
	"moderation.hierarchy":
		"Nie mogę moderować tego członka z powodu hierarchii ról.",
	"moderation.self": "Nie możesz moderować samego siebie.",
	"moderation.owner": "Nie mogę moderować właściciela serwera.",
	"moderation.invalidTime":
		"Użyj czasu takiego jak `10m`, `1h` lub `1d`. Maksimum to 28 dni.",
	"moderation.notBanned": "Ten użytkownik nie jest zbanowany.",
	"moderation.failed": "Nie udało się zmodyfikować tego użytkownika.",

	"kick.description": "Wyrzuca członka z serwera",
	"softban.description":
		"Banuje i odbanowuje członka, aby usunąć jego wiadomości",
	"moderation.kicked": "-# **{user}** (`{id}`) został wyrzucony.",
	"moderation.softbanned": "-# **{user}** (`{id}`) został softbanowany.",

	"moderation.reasonOption": "Powód (opcjonalnie)",
	"moderation.reasonLine": "-# **Powód:** {reason}",

	"help.description": "Zobacz listę komend",
	"help.placeholder": "Wybierz kategorię",
	"help.category.utility": "Narzędzia",
	"help.category.roleplay": "Roleplay",
	"help.category.moderation": "Moderacja",
	"help.category.settings": "Ustawienia bota",
	"help.home": "Start",

	"roleplay.description": "Wyślij GIF z roleplay",
	"roleplay.option": "Użytkownik, którego dotyczy",
	"roleplay.subcommand": "Wyślij GIF z {action}",

	"avatar.description": "Wyświetla awatar użytkownika",
	"banner.description": "Wyświetla baner użytkownika",
	"guildbanner.description": "Wyświetla baner serwera",
	"guildicon.description": "Wyświetla ikonę serwera",
	"utility.option": "Użytkownik do wyświetlenia",
	"utility.userNotFound": "Nie znaleziono użytkownika.",
	"utility.noBanner": "Ten użytkownik nie ma banera.",
	"utility.noGuildBanner": "Ten serwer nie ma banera.",
	"utility.noGuildIcon": "Ten serwer nie ma ikony.",
	"utility.unavailable": "Obraz jest niedostępny.",
};

export default pl;
