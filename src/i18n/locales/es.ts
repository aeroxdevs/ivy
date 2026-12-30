import type { TranslationKey } from "./en";

const es: Record<TranslationKey, string> = {
	"ping.description": "Muestra la latencia del bot",
	"ping.calculating": "Calculando latencia...",
	"ping.title": "🏓 ¡Pong!",
	"ping.latency": "Latencia",
	"ping.api": "API",
	"ping.websocket": "Mi latencia de **websocket** es **{latency}** ms.",
	"ping.refresh": "Actualizar",

	"botinfo.description": "Ver información sobre el bot",

	"language.description": "Cambia el idioma del bot",
	"language.option": "Idioma a usar",
	"language.invalid": "Ese idioma no es compatible.",
	"language.current": "Idioma actual: {language}",
	"language.updated": "Idioma cambiado a {language}.",

	"permission.dev": "Este comando está restringido a los desarrolladores",
	"permission.admin": "Este comando requiere permisos de Administrador",
	"permission.staff": "Este comando requiere un rol de staff",
	"permission.denied": "No tienes permiso para usar este comando",

	"cooldown.command":
		"Espera **{seconds}s** antes de usar este comando otra vez",
	"cooldown.interaction": "Espera **{seconds}s** antes de intentarlo otra vez",

	"error.command": "Ocurrió un error al ejecutar el comando",
	"error.interaction": "Ocurrió un error al procesar la interacción",
	"error.guildOnly": "Este comando solo se puede usar en servidores.",

	"prefix.description": "Mira o cambia el prefijo del servidor",
	"prefix.set.description": "Cambia el prefijo del servidor",
	"prefix.set.option": "Nuevo prefijo para este servidor",
	"prefix.current":
		"{user} · [**Guild Prefix**]({url}) de este **servidor** es `{prefix}`",
	"prefix.changed":
		"{user} · [**Guild Prefix**]({url}) ha sido **cambiado** a `{prefix}`",
	"prefix.mention":
		"{user} Mi prefijo en {guild} es **{prefix}**\nCámbialo con `{prefix}prefix set (prefix)`",
	"prefix.support": "Servidor de soporte",
	"prefix.invalid":
		"El prefijo debe tener 1-10 caracteres y no puede tener espacios.",
	"prefix.permission":
		"Necesitas el permiso Gestionar servidor para cambiar el prefijo.",
	"prefix.usage": "Usa `{prefix}prefix set (prefix)` para cambiar el prefijo.",

	"serverinfo.description": "Muestra información de este servidor",
	"serverinfo.defaultDescription":
		"Una comunidad con {members} miembros, {text} canales de texto y {voice} canales de voz.",
	"serverinfo.information": "Información",
	"serverinfo.general": "General",
	"serverinfo.ownerLine": "**Propietario:** {owner}",
	"serverinfo.membersLine": "**{members} miembros · {roles} roles**",
	"serverinfo.channelsLine":
		"**Canales de texto:** {text} · **Canales de voz:** {voice}",
	"serverinfo.createdLine": "**Creado** {created}",
	"serverinfo.idLine": "**ID**: {id}",
	"serverinfo.icon": "Icono",
	"serverinfo.banner": "Banner",
	"serverinfo.link": "Enlace del servidor",

	"userinfo.description": "Muestra información de este usuario",
	"userinfo.lastSeen": "Visto por última vez en [Este mensaje]({link})",
	"userinfo.optionUser": "Usuario a ver",
	"userinfo.optionQuery": "ID o nombre de usuario",
	"userinfo.notFound": "Usuario no encontrado",
	"userinfo.information": "Información",
	"userinfo.general": "General",
	"userinfo.highestRoleLine": "**Rol más alto:** {role}",
	"userinfo.statusLine": "**Estado:** {status}",
	"userinfo.boostingLine": "**Impulsando:** {boosting}",
	"userinfo.boostingSince": "Desde {since}",
	"userinfo.joinedLine": "**Se unió** {joined}",
	"userinfo.createdLine": "**Cuenta creada** {created}",
	"userinfo.idLine": "**ID**: {id}",
	"userinfo.avatar": "Avatar",
	"userinfo.banner": "Banner",
	"userinfo.profile": "Enlace del perfil",
	"userinfo.none": "Ninguno",
	"userinfo.status.online": "En línea",
	"userinfo.status.idle": "Ausente",
	"userinfo.status.dnd": "No molestar",
	"userinfo.status.offline": "Desconectado",

	"moderation.userOption": "Usuario a moderar",
	"moderation.userIdOption": "ID o mención del usuario",
	"moderation.timeOption":
		"Duración del silencio temporal, por ejemplo 10m, 1h o 1d",
	"ban.description": "Banea a un usuario del servidor",
	"unban.description": "Desbanea a un usuario del servidor",
	"mute.description": "Silencia temporalmente a un miembro en el servidor",
	"unmute.description": "Quita el silencio temporal a un miembro",
	"moderation.banned": "-# **{user}** (`{id}`) ha sido baneado.",
	"moderation.unbanned": "-# **{user}** (`{id}`) ha sido desbaneado.",
	"moderation.muted":
		"-# **{user}** (`{id}`) ha sido silenciado durante **{time}**.",
	"moderation.unmuted": "-# **{user}** (`{id}`) ha sido desilenciado.",
	"moderation.userNotFound": "Usuario no encontrado.",
	"moderation.memberNotFound": "Miembro no encontrado en este servidor.",
	"moderation.permission": "No tienes permiso para moderar miembros.",
	"moderation.botPermission": "No tengo permiso para moderar miembros.",
	"moderation.hierarchy":
		"No puedo moderar a este miembro por la jerarquía de roles.",
	"moderation.self": "No puedes moderarte a ti mismo.",
	"moderation.owner": "No puedo moderar al dueño del servidor.",
	"moderation.invalidTime":
		"Usa un tiempo como `10m`, `1h` o `1d`. El máximo es 28 días.",
	"moderation.notBanned": "Este usuario no está baneado.",
	"moderation.failed": "No se pudo moderar a este usuario.",

	"kick.description": "Expulsa a un miembro del servidor",
	"softban.description":
		"Banea y desbanea a un miembro para borrar sus mensajes",
	"moderation.kicked": "-# **{user}** (`{id}`) ha sido expulsado.",
	"moderation.softbanned": "-# **{user}** (`{id}`) ha sido softbaneado.",

	"purge.description": "Eliminar hasta 100 mensajes recientes",
	"purge.amountOption": "Número de mensajes a eliminar (1-100)",
	"slowmode.description": "Establecer el modo lento del canal",
	"slowmode.timeOption": "Duración como 0, off, 10s, 5m o 1h (máx. 6h)",
	"lock.description": "Bloquear el canal actual para @everyone",
	"unlock.description": "Desbloquear el canal actual para @everyone",
	"hide.description": "Ocultar el canal actual a @everyone",
	"unhide.description": "Mostrar el canal actual a @everyone",
	"nick.description": "Cambiar o restablecer el apodo de un miembro",
	"nick.nameOption": "Nuevo apodo (déjalo vacío para restablecer)",
	"role.description": "Añadir o quitar un rol a un miembro",
	"role.roleOption": "Rol para alternar",
	"moderation.purged": "-# Se eliminaron **{count}** mensaje(s).",
	"moderation.invalidAmount": "Introduce un número entre `1` y `100`.",
	"moderation.noMessages":
		"No se encontraron mensajes eliminables (los mensajes con más de 14 días no se pueden eliminar en masa).",
	"moderation.slowmodeSet": "-# Modo lento establecido en **{time}**.",
	"moderation.slowmodeOff": "-# Modo lento desactivado.",
	"moderation.invalidSlowmode":
		"Usa `0`, `off` o un tiempo como `10s`, `5m` o `1h`. El máximo es 6 horas.",
	"moderation.locked": "-# Canal bloqueado para `@everyone`.",
	"moderation.unlocked": "-# Canal desbloqueado para `@everyone`.",
	"moderation.hidden": "-# Canal ocultado a `@everyone`.",
	"moderation.unhidden": "-# Canal visible de nuevo para `@everyone`.",
	"moderation.channelUnsupported":
		"Este comando no se puede usar en este tipo de canal.",
	"moderation.nickChanged": "-# Se cambió el apodo de **{user}** a **{nick}**.",
	"moderation.nickCleared": "-# Se restableció el apodo de **{user}**.",
	"moderation.nickTooLong": "El apodo debe tener 32 caracteres o menos.",
	"moderation.roleAdded": "-# Se añadió {role} a **{user}**.",
	"moderation.roleRemoved": "-# Se quitó {role} de **{user}**.",
	"moderation.roleNotFound": "Rol no encontrado.",
	"moderation.roleEveryone": "No puedes modificar el rol `@everyone`.",
	"moderation.roleManaged":
		"No puedo asignar ni quitar un rol gestionado por una integración.",
	"moderation.roleHierarchy":
		"No puedo gestionar este rol debido a la jerarquía de roles.",
	"moderation.reasonOption": "Razón (opcional)",
	"moderation.reasonLine": "-# **Razón:** {reason}",

	"help.description": "Ver la lista de comandos",
	"help.placeholder": "Selecciona una categoría",
	"help.category.utility": "Utilidades",
	"help.category.roleplay": "Juegos de rol",
	"help.category.moderation": "Moderación",
	"help.category.settings": "Ajustes del bot",
	"help.home": "Inicio",

	"roleplay.description": "Envía un GIF de rol",
	"roleplay.option": "Usuario al que aplicarlo",
	"roleplay.subcommand": "Envía un GIF de {action}",

	"avatar.description": "Ver el avatar de un usuario",
	"banner.description": "Ver el banner de un usuario",
	"guildbanner.description": "Ver el banner del servidor",
	"guildicon.description": "Ver el icono del servidor",
	"utility.option": "Usuario a ver",
	"utility.userNotFound": "Usuario no encontrado.",
	"utility.noBanner": "Este usuario no tiene banner.",
	"utility.noGuildBanner": "Este servidor no tiene banner.",
	"utility.noGuildIcon": "Este servidor no tiene icono.",
	"utility.unavailable": "Imagen no disponible.",
};

export default es;
