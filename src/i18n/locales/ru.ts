import type { TranslationKey } from "./en";

const ru: Record<TranslationKey, string> = {
	"ping.description": "Показывает задержку бота",
	"ping.calculating": "Вычисление задержки...",
	"ping.title": "🏓 Понг!",
	"ping.latency": "Задержка",
	"ping.api": "API",
	"ping.websocket": "Задержка **websocket** — **{latency}** мс.",
	"ping.refresh": "Обновить",

	"botinfo.description": "Показать информацию о боте",

	"language.description": "Меняет язык бота",
	"language.option": "Язык для использования",
	"language.invalid": "Этот язык не поддерживается.",
	"language.current": "Текущий язык: {language}",
	"language.updated": "Язык изменён на {language}.",

	"permission.dev": "Эта команда доступна только разработчикам",
	"permission.admin": "Для этой команды нужны права администратора",
	"permission.staff": "Для этой команды нужна роль персонала",
	"permission.denied": "У вас нет прав на использование этой команды",

	"cooldown.command":
		"Подождите **{seconds} с** перед повторным использованием команды",
	"cooldown.interaction": "Подождите **{seconds} с** перед повторной попыткой",

	"error.command": "Произошла ошибка при выполнении команды",
	"error.interaction": "Произошла ошибка при обработке взаимодействия",
	"error.guildOnly": "Эту команду можно использовать только на сервере.",

	"prefix.description": "Просмотр или изменение префикса сервера",
	"prefix.set.description": "Изменяет префикс сервера",
	"prefix.set.option": "Новый префикс для этого сервера",
	"prefix.current":
		"{user} · [**Guild Prefix**]({url}) префикс этого **сервера** — `{prefix}`",
	"prefix.changed":
		"{user} · [**Guild Prefix**]({url}) **изменён** на `{prefix}`",
	"prefix.mention":
		"{user} Мой префикс на {guild} — **{prefix}**\nИзмените его с помощью `{prefix}prefix set (prefix)`",
	"prefix.support": "Сервер поддержки",
	"prefix.invalid": "Префикс должен быть от 1 до 10 символов без пробелов.",
	"prefix.permission":
		"Для изменения префикса нужно право «Управление сервером».",
	"prefix.usage":
		"Используйте `{prefix}prefix set (prefix)`, чтобы изменить префикс.",

	"serverinfo.description": "Показать информацию об этом сервере",
	"serverinfo.defaultDescription":
		"Сообщество с {members} участниками, {text} текстовыми каналами и {voice} голосовыми каналами.",
	"serverinfo.information": "Информация",
	"serverinfo.general": "Общее",
	"serverinfo.ownerLine": "**Владелец:** {owner}",
	"serverinfo.membersLine": "**{members} участников · {roles} ролей**",
	"serverinfo.channelsLine":
		"**Текстовые каналы:** {text} · **Голосовые каналы:** {voice}",
	"serverinfo.createdLine": "**Создан** {created}",
	"serverinfo.idLine": "**ID**: {id}",
	"serverinfo.icon": "Иконка",
	"serverinfo.banner": "Баннер",
	"serverinfo.link": "Ссылка на сервер",

	"userinfo.description": "Показать информацию об этом пользователе",
	"userinfo.lastSeen": "В последний раз замечен в [этом сообщении]({link})",
	"userinfo.optionUser": "Пользователь для просмотра",
	"userinfo.optionQuery": "ID или имя пользователя",
	"userinfo.notFound": "Пользователь не найден",
	"userinfo.information": "Информация",
	"userinfo.general": "Общее",
	"userinfo.highestRoleLine": "**Высшая роль:** {role}",
	"userinfo.statusLine": "**Статус:** {status}",
	"userinfo.boostingLine": "**Бустит:** {boosting}",
	"userinfo.boostingSince": "С {since}",
	"userinfo.joinedLine": "**Присоединился** {joined}",
	"userinfo.createdLine": "**Аккаунт создан** {created}",
	"userinfo.idLine": "**ID**: {id}",
	"userinfo.avatar": "Аватар",
	"userinfo.banner": "Баннер",
	"userinfo.profile": "Ссылка на профиль",
	"userinfo.none": "Нет",
	"userinfo.status.online": "В сети",
	"userinfo.status.idle": "Неактивен",
	"userinfo.status.dnd": "Не беспокоить",
	"userinfo.status.offline": "Не в сети",

	"moderation.userOption": "Пользователь для модерации",
	"moderation.userIdOption": "ID или упоминание пользователя",
	"moderation.timeOption": "Длительность тайм-аута, например 10m, 1h или 1d",
	"ban.description": "Банит пользователя на сервере",
	"unban.description": "Разбанивает пользователя на сервере",
	"mute.description": "Выдаёт тайм-аут участнику сервера",
	"unmute.description": "Снимает тайм-аут с участника",
	"moderation.banned": "-# **{user}** (`{id}`) был забанен.",
	"moderation.unbanned": "-# **{user}** (`{id}`) был разбанен.",
	"moderation.muted": "-# **{user}** (`{id}`) получил мут на **{time}**.",
	"moderation.unmuted": "-# **{user}** (`{id}`) был размучен.",
	"moderation.userNotFound": "Пользователь не найден.",
	"moderation.memberNotFound": "Участник не найден на этом сервере.",
	"moderation.permission": "У вас нет прав на модерацию участников.",
	"moderation.botPermission": "У меня нет прав на модерацию участников.",
	"moderation.hierarchy":
		"Я не могу модерировать этого участника из-за иерархии ролей.",
	"moderation.self": "Вы не можете модерировать себя.",
	"moderation.owner": "Я не могу модерировать владельца сервера.",
	"moderation.invalidTime":
		"Используйте время вроде `10m`, `1h` или `1d`. Максимум — 28 дней.",
	"moderation.notBanned": "Этот пользователь не забанен.",
	"moderation.failed": "Не удалось модерировать этого пользователя.",

	"kick.description": "Кикает участника с сервера",
	"softban.description":
		"Банит и разбанивает участника, чтобы удалить его сообщения",
	"moderation.kicked": "-# **{user}** (`{id}`) был кикнут.",
	"moderation.softbanned": "-# **{user}** (`{id}`) был softban.",

	"purge.description": "Delete up to 100 recent messages",
	"purge.amountOption": "Number of messages to delete (1-100)",
	"slowmode.description": "Set channel slowmode duration",
	"slowmode.timeOption": "Duration like 0, off, 10s, 5m, or 1h (max 6h)",
	"lock.description": "Lock the current channel for @everyone",
	"unlock.description": "Unlock the current channel for @everyone",
	"hide.description": "Hide the current channel from @everyone",
	"unhide.description": "Unhide the current channel from @everyone",
	"nick.description": "Change or reset a member's nickname",
	"nick.nameOption": "New nickname (leave empty to reset)",
	"role.description": "Add or remove a role from a member",
	"role.roleOption": "Role to toggle",
	"moderation.purged": "-# Deleted **{count}** message(s).",
	"moderation.invalidAmount": "Enter a number between `1` and `100`.",
	"moderation.noMessages":
		"No deletable messages found (messages older than 14 days cannot be bulk deleted).",
	"moderation.slowmodeSet": "-# Slowmode set to **{time}**.",
	"moderation.slowmodeOff": "-# Slowmode disabled.",
	"moderation.invalidSlowmode":
		"Use `0`, `off`, or a time like `10s`, `5m`, or `1h`. Maximum is 6 hours.",
	"moderation.locked": "-# Channel locked for `@everyone`.",
	"moderation.unlocked": "-# Channel unlocked for `@everyone`.",
	"moderation.hidden": "-# Channel hidden from `@everyone`.",
	"moderation.unhidden": "-# Channel unhidden for `@everyone`.",
	"moderation.channelUnsupported":
		"This command cannot be used in this channel type.",
	"moderation.nickChanged": "-# Changed **{user}**'s nickname to **{nick}**.",
	"moderation.nickCleared": "-# Reset **{user}**'s nickname.",
	"moderation.nickTooLong": "Nickname must be 32 characters or fewer.",
	"moderation.roleAdded": "-# Added {role} to **{user}**.",
	"moderation.roleRemoved": "-# Removed {role} from **{user}**.",
	"moderation.roleNotFound": "Role not found.",
	"moderation.roleEveryone": "You cannot modify the `@everyone` role.",
	"moderation.roleManaged":
		"I cannot assign or remove a managed integration role.",
	"moderation.roleHierarchy":
		"I cannot manage this role because of role hierarchy.",
	"moderation.reasonOption": "Причина (необязательно)",
	"moderation.reasonLine": "-# **Причина:** {reason}",

	"help.description": "Посмотреть список команд",
	"help.placeholder": "Выберите категорию",
	"help.category.utility": "Утилиты",
	"help.category.roleplay": "Ролевые игры",
	"help.category.moderation": "Модерация",
	"help.category.settings": "Настройки бота",
	"help.home": "Главная",

	"roleplay.description": "Отправить GIF для ролевой игры",
	"roleplay.option": "Пользователь, к которому применить",
	"roleplay.subcommand": "Отправить GIF с {action}",

	"avatar.description": "Показать аватар пользователя",
	"banner.description": "Показать баннер пользователя",
	"guildbanner.description": "Показать баннер сервера",
	"guildicon.description": "Показать значок сервера",
	"utility.option": "Пользователь для просмотра",
	"utility.userNotFound": "Пользователь не найден.",
	"utility.noBanner": "У этого пользователя нет баннера.",
	"utility.noGuildBanner": "У этого сервера нет баннера.",
	"utility.noGuildIcon": "У этого сервера нет значка.",
	"utility.unavailable": "Изображение недоступно.",
};

export default ru;
