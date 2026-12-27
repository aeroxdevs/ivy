const en = {
  'ping.description': 'Check the bot latency',
  'ping.calculating': 'Calculating latency...',
  'ping.title': '🏓 Pong!',
  'ping.latency': 'Latency',
  'ping.api': 'API',
  'ping.websocket': 'My **websocket** latency is **{latency}** ms.',
  'ping.refresh': 'Refresh',

  'language.description': 'Change the bot language',
  'language.option': 'Language to use',
  'language.invalid': 'That language is not supported.',
  'language.current': 'Current language: {language}',
  'language.updated': 'Language changed to {language}.',

  'permission.dev': 'This command is restricted to developers',
  'permission.admin': 'This command requires Administrator permissions',
  'permission.staff': 'This command requires a staff role',
  'permission.denied': 'You do not have permission to use this command',

  'cooldown.command': 'Wait **{seconds}s** before using this command again',
  'cooldown.interaction': 'Wait **{seconds}s** before using this again',

  'error.command': 'An error occurred while executing the command',
  'error.interaction': 'An error occurred while processing the interaction',
  'error.guildOnly': 'This command can only be used in servers.'
}

export type TranslationKey = keyof typeof en

export default en
