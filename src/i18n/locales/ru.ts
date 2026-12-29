import type { TranslationKey } from './en'

const ru: Record<TranslationKey, string> = {
  'ping.description': 'Показывает задержку бота',
  'ping.calculating': 'Вычисление задержки...',
  'ping.title': '🏓 Понг!',
  'ping.latency': 'Задержка',
  'ping.api': 'API',
  'ping.websocket': 'Задержка **websocket** — **{latency}** мс.',
  'ping.refresh': 'Обновить',

  'botinfo.description': 'Показать информацию о боте',

  'language.description': 'Меняет язык бота',
  'language.option': 'Язык для использования',
  'language.invalid': 'Этот язык не поддерживается.',
  'language.current': 'Текущий язык: {language}',
  'language.updated': 'Язык изменён на {language}.',

  'permission.dev': 'Эта команда доступна только разработчикам',
  'permission.admin': 'Для этой команды нужны права администратора',
  'permission.staff': 'Для этой команды нужна роль персонала',
  'permission.denied': 'У вас нет прав на использование этой команды',

  'cooldown.command': 'Подождите **{seconds} с** перед повторным использованием команды',
  'cooldown.interaction': 'Подождите **{seconds} с** перед повторной попыткой',

  'error.command': 'Произошла ошибка при выполнении команды',
  'error.interaction': 'Произошла ошибка при обработке взаимодействия',
  'error.guildOnly': 'Эту команду можно использовать только на сервере.',

  'prefix.description': 'Просмотр или изменение префикса сервера',
  'prefix.set.description': 'Изменяет префикс сервера',
  'prefix.set.option': 'Новый префикс для этого сервера',
  'prefix.current': '{user} · [**Guild Prefix**]({url}) префикс этого **сервера** — `{prefix}`',
  'prefix.changed': '{user} · [**Guild Prefix**]({url}) **изменён** на `{prefix}`',
  'prefix.mention':
    '{user} Мой префикс на {guild} — **{prefix}**\nИзмените его с помощью `{prefix}prefix set (prefix)`',
  'prefix.support': 'Сервер поддержки',
  'prefix.invalid': 'Префикс должен быть от 1 до 10 символов без пробелов.',
  'prefix.permission': 'Для изменения префикса нужно право «Управление сервером».',
  'prefix.usage': 'Используйте `{prefix}prefix set (prefix)`, чтобы изменить префикс.',

  'serverinfo.description': 'Показать информацию об этом сервере',
  'serverinfo.defaultDescription':
    'Сообщество с {members} участниками, {text} текстовыми каналами и {voice} голосовыми каналами.',
  'serverinfo.information': 'Информация',
  'serverinfo.general': 'Общее',
  'serverinfo.ownerLine': '**Владелец:** {owner}',
  'serverinfo.membersLine': '**{members} участников · {roles} ролей**',
  'serverinfo.channelsLine': '**Текстовые каналы:** {text} · **Голосовые каналы:** {voice}',
  'serverinfo.createdLine': '**Создан** {created}',
  'serverinfo.idLine': '**ID**: {id}',
  'serverinfo.icon': 'Иконка',
  'serverinfo.banner': 'Баннер',
  'serverinfo.link': 'Ссылка на сервер',

  'userinfo.description': 'Показать информацию об этом пользователе',
  'userinfo.lastSeen': 'В последний раз замечен в [этом сообщении]({link})',
  'userinfo.optionUser': 'Пользователь для просмотра',
  'userinfo.optionQuery': 'ID или имя пользователя',
  'userinfo.notFound': 'Пользователь не найден',
  'userinfo.information': 'Информация',
  'userinfo.general': 'Общее',
  'userinfo.highestRoleLine': '**Высшая роль:** {role}',
  'userinfo.statusLine': '**Статус:** {status}',
  'userinfo.boostingLine': '**Бустит:** {boosting}',
  'userinfo.boostingSince': 'С {since}',
  'userinfo.profileThemeLine': '**Тема профиля:** {color}',
  'userinfo.createdLine': '**Аккаунт создан** {created}',
  'userinfo.idLine': '**ID**: {id}',
  'userinfo.avatar': 'Аватар',
  'userinfo.banner': 'Баннер',
  'userinfo.profile': 'Ссылка на профиль',
  'userinfo.none': 'Нет',
  'userinfo.status.online': 'В сети',
  'userinfo.status.idle': 'Неактивен',
  'userinfo.status.dnd': 'Не беспокоить',
  'userinfo.status.offline': 'Не в сети',

  'help.description': 'Посмотреть список команд',
  'help.placeholder': 'Выберите категорию',
  'help.category.utility': 'Утилиты',
  'help.category.roleplay': 'Ролевые игры',
  'help.category.settings': 'Настройки бота',
  'help.home': 'Главная',

  'roleplay.description': 'Отправить GIF для ролевой игры',
  'roleplay.option': 'Пользователь, к которому применить',
  'roleplay.subcommand': 'Отправить GIF с {action}',

  'avatar.description': 'Показать аватар пользователя',
  'banner.description': 'Показать баннер пользователя',
  'guildbanner.description': 'Показать баннер сервера',
  'guildicon.description': 'Показать значок сервера',
  'utility.option': 'Пользователь для просмотра',
  'utility.userNotFound': 'Пользователь не найден.',
  'utility.noBanner': 'У этого пользователя нет баннера.',
  'utility.noGuildBanner': 'У этого сервера нет баннера.',
  'utility.noGuildIcon': 'У этого сервера нет значка.',
  'utility.unavailable': 'Изображение недоступно.'
}

export default ru
