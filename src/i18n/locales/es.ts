import type { TranslationKey } from './en'

const es: Record<TranslationKey, string> = {
  'ping.description': 'Muestra la latencia del bot',
  'ping.calculating': 'Calculando latencia...',
  'ping.title': '🏓 ¡Pong!',
  'ping.latency': 'Latencia',
  'ping.api': 'API',
  'ping.websocket': 'Mi latencia de **websocket** es **{latency}** ms.',
  'ping.refresh': 'Actualizar',

  'language.description': 'Cambia el idioma del bot',
  'language.option': 'Idioma a usar',
  'language.invalid': 'Ese idioma no es compatible.',
  'language.current': 'Idioma actual: {language}',
  'language.updated': 'Idioma cambiado a {language}.',

  'permission.dev': 'Este comando está restringido a los desarrolladores',
  'permission.admin': 'Este comando requiere permisos de Administrador',
  'permission.staff': 'Este comando requiere un rol de staff',
  'permission.denied': 'No tienes permiso para usar este comando',

  'cooldown.command': 'Espera **{seconds}s** antes de usar este comando otra vez',
  'cooldown.interaction': 'Espera **{seconds}s** antes de intentarlo otra vez',

  'error.command': 'Ocurrió un error al ejecutar el comando',
  'error.interaction': 'Ocurrió un error al procesar la interacción',
  'error.guildOnly': 'Este comando solo se puede usar en servidores.'
}

export default es
