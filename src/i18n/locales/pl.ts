import type { TranslationKey } from './en'

const pl: Record<TranslationKey, string> = {
  'ping.description': 'Pokazuje opóźnienie bota',
  'ping.calculating': 'Obliczanie opóźnienia...',
  'ping.title': '🏓 Pong!',
  'ping.latency': 'Opóźnienie',
  'ping.api': 'API',
  'ping.websocket': 'Moje opóźnienie **websocket** wynosi **{latency}** ms.',
  'ping.refresh': 'Odśwież',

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
  'error.guildOnly': 'Tej komendy można używać tylko na serwerze.'
}

export default pl
