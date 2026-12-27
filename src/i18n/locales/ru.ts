import type { TranslationKey } from './en'

const ru: Record<TranslationKey, string> = {
  'ping.description': 'Показывает задержку бота',
  'ping.calculating': 'Вычисление задержки...',
  'ping.title': '🏓 Понг!',
  'ping.latency': 'Задержка',
  'ping.api': 'API',
  'ping.websocket': 'Задержка **websocket** — **{latency}** мс.',
  'ping.refresh': 'Обновить',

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
  'error.guildOnly': 'Эту команду можно использовать только на сервере.'
}

export default ru
