import type { TranslationKey } from './en'

const fr: Record<TranslationKey, string> = {
  'ping.description': 'Vérifie la latence du bot',
  'ping.calculating': 'Calcul de la latence...',
  'ping.title': '🏓 Pong !',
  'ping.latency': 'Latence',
  'ping.api': 'API',
  'ping.websocket': 'Ma latence **websocket** est de **{latency}** ms.',
  'ping.refresh': 'Actualiser',

  'language.description': 'Change la langue du bot',
  'language.option': 'Langue à utiliser',
  'language.invalid': "Cette langue n'est pas prise en charge.",
  'language.current': 'Langue actuelle : {language}',
  'language.updated': 'Langue changée en {language}.',

  'permission.dev': 'Cette commande est réservée aux développeurs',
  'permission.admin': 'Cette commande nécessite la permission Administrateur',
  'permission.staff': 'Cette commande nécessite un rôle de staff',
  'permission.denied': "Vous n'avez pas la permission d'utiliser cette commande",

  'cooldown.command': 'Attendez **{seconds}s** avant de réutiliser cette commande',
  'cooldown.interaction': 'Attendez **{seconds}s** avant de réessayer',

  'error.command': "Une erreur est survenue pendant l'exécution de la commande",
  'error.interaction': "Une erreur est survenue pendant le traitement de l'interaction",
  'error.guildOnly': 'Cette commande ne peut être utilisée que dans un serveur.'
}

export default fr
