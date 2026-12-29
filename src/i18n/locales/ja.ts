import type { TranslationKey } from './en'

const ja: Record<TranslationKey, string> = {
  'ping.description': 'ボットのレイテンシを確認します',
  'ping.calculating': 'レイテンシを計算中...',
  'ping.title': '🏓 ポン！',
  'ping.latency': 'レイテンシ',
  'ping.api': 'API',
  'ping.websocket': '**WebSocket** のレイテンシは **{latency}** ms です。',
  'ping.refresh': '更新',

  'botinfo.description': 'ボットの情報を表示します',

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
  'error.guildOnly': 'このコマンドはサーバー内でのみ使用できます。',

  'prefix.description': 'サーバーのプレフィックスを表示または変更します',
  'prefix.set.description': 'サーバーのプレフィックスを変更します',
  'prefix.set.option': 'このサーバーの新しいプレフィックス',
  'prefix.current':
    '{user} · [**Guild Prefix**]({url}) この**サーバー**のプレフィックスは `{prefix}` です',
  'prefix.changed': '{user} · [**Guild Prefix**]({url}) を `{prefix}` に**変更**しました',
  'prefix.mention':
    '{user} {guild} での私のプレフィックスは **{prefix}** です\n`{prefix}prefix set (prefix)` で変更できます',
  'prefix.support': 'サポートサーバー',
  'prefix.invalid': 'プレフィックスは1〜10文字で、スペースは使えません。',
  'prefix.permission': 'プレフィックスを変更するには「サーバーを管理」権限が必要です。',
  'prefix.usage': 'プレフィックスを変更するには `{prefix}prefix set (prefix)` を使ってください。',

  'help.description': 'コマンド一覧を表示',
  'help.placeholder': 'カテゴリを選択',
  'help.category.general': '一般',
  'help.category.utility': 'ユーティリティ',
  'help.category.roleplay': 'ロールプレイ',
  'help.category.settings': 'ボット設定',
  'help.home': 'ホーム',

  'roleplay.description': 'ロールプレイGIFを送信します',
  'roleplay.option': '対象のユーザー',
  'roleplay.subcommand': '{action}のGIFを送信します',

  'avatar.description': 'ユーザーのアバターを表示します',
  'banner.description': 'ユーザーのバナーを表示します',
  'guildbanner.description': 'サーバーのバナーを表示します',
  'guildicon.description': 'サーバーのアイコンを表示します',
  'utility.option': '表示するユーザー',
  'utility.userNotFound': 'ユーザーが見つかりません。',
  'utility.noBanner': 'このユーザーにはバナーがありません。',
  'utility.noGuildBanner': 'このサーバーにはバナーがありません。',
  'utility.noGuildIcon': 'このサーバーにはアイコンがありません。',
  'utility.unavailable': '画像を利用できません。'
}

export default ja
