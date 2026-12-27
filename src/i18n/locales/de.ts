import type { TranslationKey } from './en'

const de: Record<TranslationKey, string> = {
  'ping.description': 'Zeigt die Latenz des Bots',
  'ping.calculating': 'Latenz wird berechnet...',
  'ping.title': '🏓 Pong!',
  'ping.latency': 'Latenz',
  'ping.api': 'API',
  'ping.websocket': 'Meine **Websocket**-Latenz beträgt **{latency}** ms.',
  'ping.refresh': 'Aktualisieren',

  'language.description': 'Ändert die Sprache des Bots',
  'language.option': 'Zu verwendende Sprache',
  'language.invalid': 'Diese Sprache wird nicht unterstützt.',
  'language.current': 'Aktuelle Sprache: {language}',
  'language.updated': 'Sprache auf {language} geändert.',

  'permission.dev': 'Dieser Befehl ist nur für Entwickler',
  'permission.admin': 'Dieser Befehl erfordert Administratorrechte',
  'permission.staff': 'Dieser Befehl erfordert eine Team-Rolle',
  'permission.denied': 'Du hast keine Berechtigung, diesen Befehl zu nutzen',

  'cooldown.command': 'Warte **{seconds}s**, bevor du diesen Befehl erneut nutzt',
  'cooldown.interaction': 'Warte **{seconds}s**, bevor du es erneut versuchst',

  'error.command': 'Beim Ausführen des Befehls ist ein Fehler aufgetreten',
  'error.interaction': 'Beim Verarbeiten der Interaktion ist ein Fehler aufgetreten',
  'error.guildOnly': 'Dieser Befehl kann nur auf Servern genutzt werden.'
}

export default de
