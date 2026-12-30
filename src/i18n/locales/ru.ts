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

	"purge.description": "Удалить до 100 последних сообщений",
	"purge.amountOption": "Количество сообщений для удаления (1-100)",
	"slowmode.description": "Установить медленный режим канала",
	"slowmode.timeOption":
		"Длительность, например 0, off, 10s, 5m или 1h (макс. 6h)",
	"lock.description": "Закрыть текущий канал для @everyone",
	"unlock.description": "Открыть текущий канал для @everyone",
	"hide.description": "Скрыть текущий канал от @everyone",
	"unhide.description": "Показать текущий канал для @everyone",
	"nick.description": "Изменить или сбросить никнейм участника",
	"nick.nameOption": "Новый никнейм (оставьте пустым для сброса)",
	"role.description": "Выдать или снять роль у участника",
	"role.roleOption": "Роль для переключения",
	"moderation.purged": "-# Удалено **{count}** сообщений.",
	"moderation.invalidAmount": "Введите число от `1` до `100`.",
	"moderation.noMessages":
		"Удаляемых сообщений не найдено (сообщения старше 14 дней нельзя удалять массово).",
	"moderation.slowmodeSet": "-# Медленный режим установлен на **{time}**.",
	"moderation.slowmodeOff": "-# Медленный режим отключён.",
	"moderation.invalidSlowmode":
		"Используйте `0`, `off` или время вроде `10s`, `5m` или `1h`. Максимум — 6 часов.",
	"moderation.locked": "-# Канал закрыт для `@everyone`.",
	"moderation.unlocked": "-# Канал открыт для `@everyone`.",
	"moderation.hidden": "-# Канал скрыт от `@everyone`.",
	"moderation.unhidden": "-# Канал снова видим для `@everyone`.",
	"moderation.channelUnsupported": "Эта команда недоступна в этом типе канала.",
	"moderation.nickChanged": "-# Никнейм **{user}** изменён на **{nick}**.",
	"moderation.nickCleared": "-# Никнейм **{user}** сброшен.",
	"moderation.nickTooLong": "Никнейм должен быть не длиннее 32 символов.",
	"moderation.roleAdded": "-# Выдана роль {role} участнику **{user}**.",
	"moderation.roleRemoved": "-# Снята роль {role} у участника **{user}**.",
	"moderation.roleNotFound": "Роль не найдена.",
	"moderation.roleEveryone": "Вы не можете изменять роль `@everyone`.",
	"moderation.roleManaged":
		"Нельзя выдавать или снимать роль, управляемую интеграцией.",
	"moderation.roleHierarchy":
		"Невозможно управлять этой ролью из-за иерархии ролей.",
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
