import type { TranslationKey } from './en'

const es: Record<TranslationKey, string> = {
  'ping.description': 'Muestra la latencia del bot',
  'ping.calculating': 'Calculando latencia...',
  'ping.title': '🏓 ¡Pong!',
  'ping.latency': 'Latencia',
  'ping.api': 'API',
  'ping.websocket': 'Mi latencia de **websocket** es **{latency}** ms.',
  'ping.refresh': 'Actualizar',

  'botinfo.description': 'Ver información sobre el bot',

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
  'error.guildOnly': 'Este comando solo se puede usar en servidores.',

  'prefix.description': 'Mira o cambia el prefijo del servidor',
  'prefix.set.description': 'Cambia el prefijo del servidor',
  'prefix.set.option': 'Nuevo prefijo para este servidor',
  'prefix.current': '{user} · [**Guild Prefix**]({url}) de este **servidor** es `{prefix}`',
  'prefix.changed': '{user} · [**Guild Prefix**]({url}) ha sido **cambiado** a `{prefix}`',
  'prefix.mention':
    '{user} Mi prefijo en {guild} es **{prefix}**\nCámbialo con `{prefix}prefix set (prefix)`',
  'prefix.support': 'Servidor de soporte',
  'prefix.invalid': 'El prefijo debe tener 1-10 caracteres y no puede tener espacios.',
  'prefix.permission': 'Necesitas el permiso Gestionar servidor para cambiar el prefijo.',
  'prefix.usage': 'Usa `{prefix}prefix set (prefix)` para cambiar el prefijo.',

  'help.description': 'Ver la lista de comandos',
  'help.placeholder': 'Selecciona una categoría',
  'help.category.general': 'General',
  'help.category.utility': 'Utilidades',
  'help.category.roleplay': 'Juegos de rol',
  'help.category.settings': 'Ajustes del bot',
  'help.home': 'Inicio',

  'roleplay.description': 'Envía un GIF de rol',
  'roleplay.option': 'Usuario al que aplicarlo',
  'roleplay.subcommand': 'Envía un GIF de {action}',

  'avatar.description': 'Ver el avatar de un usuario',
  'banner.description': 'Ver el banner de un usuario',
  'guildbanner.description': 'Ver el banner del servidor',
  'guildicon.description': 'Ver el icono del servidor',
  'utility.option': 'Usuario a ver',
  'utility.userNotFound': 'Usuario no encontrado.',
  'utility.noBanner': 'Este usuario no tiene banner.',
  'utility.noGuildBanner': 'Este servidor no tiene banner.',
  'utility.noGuildIcon': 'Este servidor no tiene icono.',
  'utility.unavailable': 'Imagen no disponible.'
}

export default es
