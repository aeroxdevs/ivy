import type { TranslationKey } from './en'

const pl: Record<TranslationKey, string> = {
  'ping.description': 'Pokazuje opóźnienie bota',
  'ping.calculating': 'Obliczanie opóźnienia...',
  'ping.title': '🏓 Pong!',
  'ping.latency': 'Opóźnienie',
  'ping.api': 'API',
  'ping.websocket': 'Moje opóźnienie **websocket** wynosi **{latency}** ms.',
  'ping.refresh': 'Odśwież',

  'botinfo.description': 'Wyświetla informacje o bocie',

  'language.description': 'Zmienia język bota',
  'language.option': 'Język do użycia',
  'language.invalid': 'Ten język nie jest obsługiwany.',
  'language.current': 'Aktualny język: {language}',
  'language.updated': 'Język zmieniony na {language}.',

  'permission.dev': 'Ta komenda jest tylko dla deweloperów',
  'permission.admin': 'Ta komenda wymaga uprawnień administratora',
  'permission.staff': 'Ta komenda wymaga roli personelu',
  'permission.denied': 'Nie masz uprawnień do użycia tej komendy',

  'cooldown.command': 'Poczekaj **{seconds}s** przed ponownym użyciem tej komendy',
  'cooldown.interaction': 'Poczekaj **{seconds}s** przed kolejną próbą',

  'error.command': 'Wystąpił błąd podczas wykonywania komendy',
  'error.interaction': 'Wystąpił błąd podczas obsługi interakcji',
  'error.guildOnly': 'Tej komendy można używać tylko na serwerze.',

  'prefix.description': 'Wyświetla lub zmienia prefiks serwera',
  'prefix.set.description': 'Zmienia prefiks serwera',
  'prefix.set.option': 'Nowy prefiks dla tego serwera',
  'prefix.current': '{user} · [**Guild Prefix**]({url}) dla tego **serwera** to `{prefix}`',
  'prefix.changed': '{user} · [**Guild Prefix**]({url}) został **zmieniony** na `{prefix}`',
  'prefix.mention':
    '{user} Mój prefiks na {guild} to **{prefix}**\nZmień go za pomocą `{prefix}prefix set (prefix)`',
  'prefix.support': 'Serwer wsparcia',
  'prefix.invalid': 'Prefiks musi mieć 1-10 znaków i nie może zawierać spacji.',
  'prefix.permission': 'Do zmiany prefiksu potrzebujesz uprawnienia Zarządzanie serwerem.',
  'prefix.usage': 'Użyj `{prefix}prefix set (prefix)`, aby zmienić prefiks.',

  'serverinfo.description': 'Wyświetla informacje o tym serwerze',
  'serverinfo.defaultDescription':
    'Społeczność z {members} członkami, {text} kanałami tekstowymi i {voice} kanałami głosowymi.',
  'serverinfo.information': 'Informacje',
  'serverinfo.general': 'Ogólne',
  'serverinfo.ownerLine': '**Właściciel:** {owner}',
  'serverinfo.membersLine': '**{members} członków · {roles} ról**',
  'serverinfo.channelsLine': '**Kanały tekstowe:** {text} · **Kanały głosowe:** {voice}',
  'serverinfo.createdLine': '**Utworzono** {created}',
  'serverinfo.idLine': '**ID**: {id}',
  'serverinfo.icon': 'Ikona',
  'serverinfo.banner': 'Baner',
  'serverinfo.link': 'Link serwera',

  'userinfo.description': 'Wyświetla informacje o tym użytkowniku',
  'userinfo.lastSeen': 'Ostatnio widziany pod [tą wiadomością]({link})',
  'userinfo.optionUser': 'Użytkownik do wyświetlenia',
  'userinfo.optionQuery': 'ID lub nazwa użytkownika',
  'userinfo.notFound': 'Nie znaleziono użytkownika',
  'userinfo.information': 'Informacje',
  'userinfo.general': 'Ogólne',
  'userinfo.highestRoleLine': '**Najwyższa rola:** {role}',
  'userinfo.statusLine': '**Status:** {status}',
  'userinfo.boostingLine': '**Ulepsza serwer:** {boosting}',
  'userinfo.boostingSince': 'Od {since}',
  'userinfo.profileThemeLine': '**Motyw profilu:** {color}',
  'userinfo.createdLine': '**Konto utworzono** {created}',
  'userinfo.idLine': '**ID**: {id}',
  'userinfo.avatar': 'Awatar',
  'userinfo.banner': 'Baner',
  'userinfo.profile': 'Link do profilu',
  'userinfo.none': 'Brak',
  'userinfo.status.online': 'Online',
  'userinfo.status.idle': 'Nieaktywny',
  'userinfo.status.dnd': 'Nie przeszkadzać',
  'userinfo.status.offline': 'Offline',

  'help.description': 'Zobacz listę komend',
  'help.placeholder': 'Wybierz kategorię',
  'help.category.utility': 'Narzędzia',
  'help.category.roleplay': 'Roleplay',
  'help.category.settings': 'Ustawienia bota',
  'help.home': 'Start',

  'roleplay.description': 'Wyślij GIF z roleplay',
  'roleplay.option': 'Użytkownik, którego dotyczy',
  'roleplay.subcommand': 'Wyślij GIF z {action}',

  'avatar.description': 'Wyświetla awatar użytkownika',
  'banner.description': 'Wyświetla baner użytkownika',
  'guildbanner.description': 'Wyświetla baner serwera',
  'guildicon.description': 'Wyświetla ikonę serwera',
  'utility.option': 'Użytkownik do wyświetlenia',
  'utility.userNotFound': 'Nie znaleziono użytkownika.',
  'utility.noBanner': 'Ten użytkownik nie ma banera.',
  'utility.noGuildBanner': 'Ten serwer nie ma banera.',
  'utility.noGuildIcon': 'Ten serwer nie ma ikony.',
  'utility.unavailable': 'Obraz jest niedostępny.'
}

export default pl
