import type { TranslationKey } from "./en";

const ja: Record<TranslationKey, string> = {
	"ping.description": "ボットのレイテンシを確認します",
	"ping.calculating": "レイテンシを計算中...",
	"ping.title": "🏓 ポン！",
	"ping.latency": "レイテンシ",
	"ping.api": "API",
	"ping.websocket": "**WebSocket** のレイテンシは **{latency}** ms です。",
	"ping.refresh": "更新",

	"botinfo.description": "ボットの情報を表示します",

	"language.description": "ボットの言語を変更します",
	"language.option": "使用する言語",
	"language.invalid": "その言語はサポートされていません。",
	"language.current": "現在の言語: {language}",
	"language.updated": "言語を {language} に変更しました。",

	"permission.dev": "このコマンドは開発者専用です",
	"permission.admin": "このコマンドには管理者権限が必要です",
	"permission.staff": "このコマンドにはスタッフロールが必要です",
	"permission.denied": "このコマンドを使用する権限がありません",

	"cooldown.command":
		"このコマンドを再度使用するまで **{seconds}秒** お待ちください",
	"cooldown.interaction": "再度実行するまで **{seconds}秒** お待ちください",

	"error.command": "コマンドの実行中にエラーが発生しました",
	"error.interaction": "インタラクションの処理中にエラーが発生しました",
	"error.guildOnly": "このコマンドはサーバー内でのみ使用できます。",

	"prefix.description": "サーバーのプレフィックスを表示または変更します",
	"prefix.set.description": "サーバーのプレフィックスを変更します",
	"prefix.set.option": "このサーバーの新しいプレフィックス",
	"prefix.current":
		"{user} · [**Guild Prefix**]({url}) この**サーバー**のプレフィックスは `{prefix}` です",
	"prefix.changed":
		"{user} · [**Guild Prefix**]({url}) を `{prefix}` に**変更**しました",
	"prefix.mention":
		"{user} {guild} での私のプレフィックスは **{prefix}** です\n`{prefix}prefix set (prefix)` で変更できます",
	"prefix.support": "サポートサーバー",
	"prefix.invalid": "プレフィックスは1〜10文字で、スペースは使えません。",
	"prefix.permission":
		"プレフィックスを変更するには「サーバーを管理」権限が必要です。",
	"prefix.usage":
		"プレフィックスを変更するには `{prefix}prefix set (prefix)` を使ってください。",

	"serverinfo.description": "このサーバーの情報を表示します",
	"serverinfo.defaultDescription":
		"{members} 人のメンバー、{text} 個のテキストチャンネル、{voice} 個のボイスチャンネルがあるコミュニティです。",
	"serverinfo.information": "情報",
	"serverinfo.general": "一般",
	"serverinfo.ownerLine": "**オーナー:** {owner}",
	"serverinfo.membersLine": "**{members} メンバー · {roles} ロール**",
	"serverinfo.channelsLine":
		"**テキストチャンネル:** {text} · **ボイスチャンネル:** {voice}",
	"serverinfo.createdLine": "**作成日** {created}",
	"serverinfo.idLine": "**ID**: {id}",
	"serverinfo.icon": "アイコン",
	"serverinfo.banner": "バナー",
	"serverinfo.link": "サーバーリンク",

	"userinfo.description": "このユーザーの情報を表示します",
	"userinfo.lastSeen": "最後に確認された場所: [このメッセージ]({link})",
	"userinfo.optionUser": "表示するユーザー",
	"userinfo.optionQuery": "ユーザーIDまたはユーザー名",
	"userinfo.notFound": "ユーザーが見つかりません",
	"userinfo.information": "情報",
	"userinfo.general": "一般",
	"userinfo.highestRoleLine": "**最上位ロール:** {role}",
	"userinfo.statusLine": "**ステータス:** {status}",
	"userinfo.boostingLine": "**ブースト中:** {boosting}",
	"userinfo.boostingSince": "{since} から",
	"userinfo.joinedLine": "**参加日** {joined}",
	"userinfo.createdLine": "**アカウント作成日** {created}",
	"userinfo.idLine": "**ID**: {id}",
	"userinfo.avatar": "アバター",
	"userinfo.banner": "バナー",
	"userinfo.profile": "プロフィールリンク",
	"userinfo.none": "なし",
	"userinfo.status.online": "オンライン",
	"userinfo.status.idle": "アイドル",
	"userinfo.status.dnd": "取り込み中",
	"userinfo.status.offline": "オフライン",

	"moderation.userOption": "モデレートするユーザー",
	"moderation.userIdOption": "ユーザーIDまたはメンション",
	"moderation.timeOption": "タイムアウト時間（例: 10m、1h、1d）",
	"ban.description": "ユーザーをサーバーからBANします",
	"unban.description": "ユーザーのBANを解除します",
	"mute.description": "サーバー内のメンバーをタイムアウトします",
	"unmute.description": "メンバーのタイムアウトを解除します",
	"moderation.banned": "-# **{user}** (`{id}`) はBANされました。",
	"moderation.unbanned": "-# **{user}** (`{id}`) のBANが解除されました。",
	"moderation.muted":
		"-# **{user}** (`{id}`) は **{time}** ミュートされました。",
	"moderation.unmuted": "-# **{user}** (`{id}`) のミュートが解除されました。",
	"moderation.userNotFound": "ユーザーが見つかりません。",
	"moderation.memberNotFound": "このサーバーにメンバーが見つかりません。",
	"moderation.permission": "メンバーをモデレートする権限がありません。",
	"moderation.botPermission": "メンバーをモデレートする権限がありません。",
	"moderation.hierarchy":
		"ロールの階層のため、このメンバーをモデレートできません。",
	"moderation.self": "自分自身をモデレートすることはできません。",
	"moderation.owner": "サーバーのオーナーをモデレートすることはできません。",
	"moderation.invalidTime":
		"`10m`、`1h`、`1d` のような時間を使ってください。最大28日です。",
	"moderation.notBanned": "このユーザーはBANされていません。",
	"moderation.failed": "このユーザーをモデレートできませんでした。",

	"kick.description": "メンバーをサーバーからキックします",
	"softban.description":
		"メッセージを削除するため、メンバーをBANしてBAN解除します",
	"moderation.kicked": "-# **{user}** (`{id}`) はキックされました。",
	"moderation.softbanned": "-# **{user}** (`{id}`) はソフトBANされました。",

	"moderation.reasonOption": "理由（任意）",
	"moderation.reasonLine": "-# **理由:** {reason}",

	"help.description": "コマンド一覧を表示",
	"help.placeholder": "カテゴリを選択",
	"help.category.utility": "ユーティリティ",
	"help.category.roleplay": "ロールプレイ",
	"help.category.moderation": "モデレーション",
	"help.category.settings": "ボット設定",
	"help.home": "ホーム",

	"roleplay.description": "ロールプレイGIFを送信します",
	"roleplay.option": "対象のユーザー",
	"roleplay.subcommand": "{action}のGIFを送信します",

	"avatar.description": "ユーザーのアバターを表示します",
	"banner.description": "ユーザーのバナーを表示します",
	"guildbanner.description": "サーバーのバナーを表示します",
	"guildicon.description": "サーバーのアイコンを表示します",
	"utility.option": "表示するユーザー",
	"utility.userNotFound": "ユーザーが見つかりません。",
	"utility.noBanner": "このユーザーにはバナーがありません。",
	"utility.noGuildBanner": "このサーバーにはバナーがありません。",
	"utility.noGuildIcon": "このサーバーにはアイコンがありません。",
	"utility.unavailable": "画像を利用できません。",
};

export default ja;
