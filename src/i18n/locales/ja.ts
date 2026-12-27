import type { TranslationKey } from './en'

const ja: Record<TranslationKey, string> = {
  'ping.description': 'ボットのレイテンシを確認します',
  'ping.calculating': 'レイテンシを計算中...',
  'ping.title': '🏓 ポン！',
  'ping.latency': 'レイテンシ',
  'ping.api': 'API',
  'ping.websocket': '**WebSocket** のレイテンシは **{latency}** ms です。',
  'ping.refresh': '更新',

  'language.description': 'ボットの言語を変更します',
  'language.option': '使用する言語',
  'language.invalid': 'その言語はサポートされていません。',
  'language.current': '現在の言語: {language}',
  'language.updated': '言語を {language} に変更しました。',

  'permission.dev': 'このコマンドは開発者専用です',
  'permission.admin': 'このコマンドには管理者権限が必要です',
  'permission.staff': 'このコマンドにはスタッフロールが必要です',
  'permission.denied': 'このコマンドを使用する権限がありません',

  'cooldown.command': 'このコマンドを再度使用するまで **{seconds}秒** お待ちください',
  'cooldown.interaction': '再度実行するまで **{seconds}秒** お待ちください',

  'error.command': 'コマンドの実行中にエラーが発生しました',
  'error.interaction': 'インタラクションの処理中にエラーが発生しました',
  'error.guildOnly': 'このコマンドはサーバー内でのみ使用できます。'
}

export default ja
