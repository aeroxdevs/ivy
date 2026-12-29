import type { TranslationKey } from './en'

const de: Record<TranslationKey, string> = {
  'ping.description': 'Zeigt die Latenz des Bots',
  'ping.calculating': 'Latenz wird berechnet...',
  'ping.title': '🏓 Pong!',
  'ping.latency': 'Latenz',
  'ping.api': 'API',
  'ping.websocket': 'Meine **Websocket**-Latenz beträgt **{latency}** ms.',
  'ping.refresh': 'Aktualisieren',

  'botinfo.description': 'Informationen über den Bot anzeigen',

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
  'error.guildOnly': 'Dieser Befehl kann nur auf Servern genutzt werden.',

  'prefix.description': 'Server-Präfix ansehen oder ändern',
  'prefix.set.description': 'Das Server-Präfix ändern',
  'prefix.set.option': 'Neues Präfix für diesen Server',
  'prefix.current': '{user} · [**Guild Prefix**]({url}) für diesen **Server** ist `{prefix}`',
  'prefix.changed': '{user} · [**Guild Prefix**]({url}) wurde auf `{prefix}` **geändert**',
  'prefix.mention':
    '{user} Mein Präfix auf {guild} ist **{prefix}**\nÄndere es mit `{prefix}prefix set (prefix)`',
  'prefix.support': 'Support-Server',
  'prefix.invalid': 'Das Präfix muss 1–10 Zeichen lang sein und darf keine Leerzeichen enthalten.',
  'prefix.permission': 'Du brauchst die Berechtigung „Server verwalten“, um das Präfix zu ändern.',
  'prefix.usage': 'Nutze `{prefix}prefix set (prefix)`, um das Präfix zu ändern.',

  'help.description': 'Befehlsliste anzeigen',
  'help.placeholder': 'Wähle eine Kategorie',
  'help.category.general': 'Allgemein',
  'help.category.utility': 'Dienstprogramme',
  'help.category.roleplay': 'Rollenspiel',
  'help.category.settings': 'Bot-Einstellungen',
  'help.home': 'Start',

  'roleplay.description': 'Sende ein Rollenspiel-GIF',
  'roleplay.option': 'Benutzer, auf den es angewendet wird',
  'roleplay.subcommand': 'Sende ein {action}-GIF',

  'avatar.description': 'Avatar eines Benutzers anzeigen',
  'banner.description': 'Banner eines Benutzers anzeigen',
  'guildbanner.description': 'Server-Banner anzeigen',
  'guildicon.description': 'Server-Symbol anzeigen',
  'utility.option': 'Anzuzeigender Benutzer',
  'utility.userNotFound': 'Benutzer nicht gefunden.',
  'utility.noBanner': 'Dieser Benutzer hat kein Banner.',
  'utility.noGuildBanner': 'Dieser Server hat kein Banner.',
  'utility.noGuildIcon': 'Dieser Server hat kein Symbol.',
  'utility.unavailable': 'Bild nicht verfügbar.'
}

export default de
