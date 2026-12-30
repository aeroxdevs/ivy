import type { TranslationKey } from "./en";

const ko: Record<TranslationKey, string> = {
	"ping.description": "봇 지연 시간을 확인합니다",
	"ping.calculating": "지연 시간 계산 중...",
	"ping.title": "🏓 퐁!",
	"ping.latency": "지연 시간",
	"ping.api": "API",
	"ping.websocket": "**웹소켓** 지연 시간은 **{latency}** ms입니다.",
	"ping.refresh": "새로고침",

	"botinfo.description": "봇 정보를 봅니다",

	"language.description": "봇 언어를 변경합니다",
	"language.option": "사용할 언어",
	"language.invalid": "지원하지 않는 언어입니다.",
	"language.current": "현재 언어: {language}",
	"language.updated": "언어를 {language}(으)로 변경했습니다.",

	"permission.dev": "이 명령어는 개발자만 사용할 수 있습니다",
	"permission.admin": "이 명령어는 관리자 권한이 필요합니다",
	"permission.staff": "이 명령어는 스태프 역할이 필요합니다",
	"permission.denied": "이 명령어를 사용할 권한이 없습니다",

	"cooldown.command": "이 명령어를 다시 사용하려면 **{seconds}초** 기다리세요",
	"cooldown.interaction": "다시 시도하려면 **{seconds}초** 기다리세요",

	"error.command": "명령어 실행 중 오류가 발생했습니다",
	"error.interaction": "상호작용 처리 중 오류가 발생했습니다",
	"error.guildOnly": "이 명령어는 서버에서만 사용할 수 있습니다.",

	"prefix.description": "서버 접두사를 확인하거나 변경합니다",
	"prefix.set.description": "서버 접두사를 변경합니다",
	"prefix.set.option": "이 서버의 새 접두사",
	"prefix.current":
		"{user} · [**Guild Prefix**]({url}) 이 **서버**의 접두사는 `{prefix}`입니다",
	"prefix.changed":
		"{user} · [**Guild Prefix**]({url}) 가 `{prefix}`(으)로 **변경**되었습니다",
	"prefix.mention":
		"{user} {guild}에서 내 접두사는 **{prefix}**입니다\n`{prefix}prefix set (prefix)`로 변경하세요",
	"prefix.support": "지원 서버",
	"prefix.invalid": "접두사는 1~10자여야 하며 공백을 포함할 수 없습니다.",
	"prefix.permission": "접두사를 변경하려면 서버 관리 권한이 필요합니다.",
	"prefix.usage":
		"접두사를 변경하려면 `{prefix}prefix set (prefix)`를 사용하세요.",

	"serverinfo.description": "이 서버의 정보를 표시합니다",
	"serverinfo.defaultDescription":
		"{members}명의 멤버, {text}개의 텍스트 채널, {voice}개의 음성 채널이 있는 커뮤니티입니다.",
	"serverinfo.information": "정보",
	"serverinfo.general": "일반",
	"serverinfo.ownerLine": "**소유자:** {owner}",
	"serverinfo.membersLine": "**{members} 멤버 · {roles} 역할**",
	"serverinfo.channelsLine": "**텍스트 채널:** {text} · **음성 채널:** {voice}",
	"serverinfo.createdLine": "**생성일** {created}",
	"serverinfo.idLine": "**ID**: {id}",
	"serverinfo.icon": "아이콘",
	"serverinfo.banner": "배너",
	"serverinfo.link": "서버 링크",

	"userinfo.description": "이 사용자의 정보를 표시합니다",
	"userinfo.lastSeen": "마지막으로 확인된 위치: [이 메시지]({link})",
	"userinfo.optionUser": "표시할 사용자",
	"userinfo.optionQuery": "사용자 ID 또는 사용자 이름",
	"userinfo.notFound": "사용자를 찾을 수 없습니다",
	"userinfo.information": "정보",
	"userinfo.general": "일반",
	"userinfo.highestRoleLine": "**최고 역할:** {role}",
	"userinfo.statusLine": "**상태:** {status}",
	"userinfo.boostingLine": "**부스트 중:** {boosting}",
	"userinfo.boostingSince": "{since}부터",
	"userinfo.joinedLine": "**참여일** {joined}",
	"userinfo.createdLine": "**계정 생성일** {created}",
	"userinfo.idLine": "**ID**: {id}",
	"userinfo.avatar": "아바타",
	"userinfo.banner": "배너",
	"userinfo.profile": "프로필 링크",
	"userinfo.none": "없음",
	"userinfo.status.online": "온라인",
	"userinfo.status.idle": "자리 비움",
	"userinfo.status.dnd": "방해 금지",
	"userinfo.status.offline": "오프라인",

	"moderation.userOption": "제재할 사용자",
	"moderation.userIdOption": "사용자 ID 또는 멘션",
	"moderation.timeOption": "타임아웃 기간, 예: 10m, 1h, 1d",
	"ban.description": "사용자를 서버에서 차단합니다",
	"unban.description": "사용자의 서버 차단을 해제합니다",
	"mute.description": "서버 멤버에게 타임아웃을 적용합니다",
	"unmute.description": "멤버의 타임아웃을 해제합니다",
	"moderation.banned": "-# **{user}** (`{id}`) 사용자가 차단되었습니다.",
	"moderation.unbanned":
		"-# **{user}** (`{id}`) 사용자의 차단이 해제되었습니다.",
	"moderation.muted":
		"-# **{user}** (`{id}`) 사용자가 **{time}** 동안 음소거되었습니다.",
	"moderation.unmuted":
		"-# **{user}** (`{id}`) 사용자의 음소거가 해제되었습니다.",
	"moderation.userNotFound": "사용자를 찾을 수 없습니다.",
	"moderation.memberNotFound": "이 서버에서 멤버를 찾을 수 없습니다.",
	"moderation.permission": "멤버를 제재할 권한이 없습니다.",
	"moderation.botPermission": "멤버를 제재할 권한이 없습니다.",
	"moderation.hierarchy": "역할 계층 때문에 이 멤버를 제재할 수 없습니다.",
	"moderation.self": "자기 자신은 제재할 수 없습니다.",
	"moderation.owner": "서버 소유자는 제재할 수 없습니다.",
	"moderation.invalidTime":
		"`10m`, `1h`, `1d` 같은 시간을 사용하세요. 최대 28일입니다.",
	"moderation.notBanned": "이 사용자는 차단되지 않았습니다.",
	"moderation.failed": "이 사용자를 제재할 수 없습니다.",

	"kick.description": "멤버를 서버에서 추방합니다",
	"softban.description":
		"메시지를 삭제하기 위해 멤버를 차단한 뒤 차단을 해제합니다",
	"moderation.kicked": "-# **{user}** (`{id}`) 사용자가 추방되었습니다.",
	"moderation.softbanned":
		"-# **{user}** (`{id}`) 사용자가 소프트 차단되었습니다.",

	"purge.description": "최근 메시지를 최대 100개까지 삭제합니다",
	"purge.amountOption": "삭제할 메시지 수 (1-100)",
	"slowmode.description": "채널의 슬로우모드를 설정합니다",
	"slowmode.timeOption": "0, off, 10s, 5m, 1h 같은 시간 (최대 6h)",
	"lock.description": "@everyone 에 대해 현재 채널을 잠급니다",
	"unlock.description": "@everyone 에 대해 현재 채널의 잠금을 해제합니다",
	"hide.description": "@everyone 에게서 현재 채널을 숨깁니다",
	"unhide.description": "@everyone 에게 현재 채널을 다시 표시합니다",
	"nick.description": "멤버의 별명을 변경하거나 초기화합니다",
	"nick.nameOption": "새 별명 (초기화하려면 비워 두세요)",
	"role.description": "멤버에게 역할을 추가하거나 제거합니다",
	"role.roleOption": "전환할 역할",
	"moderation.purged": "-# 메시지 **{count}**개를 삭제했습니다.",
	"moderation.invalidAmount": "`1`에서 `100` 사이의 숫자를 입력하세요.",
	"moderation.noMessages":
		"삭제할 수 있는 메시지가 없습니다 (14일이 지난 메시지는 일괄 삭제할 수 없습니다).",
	"moderation.slowmodeSet": "-# 슬로우모드를 **{time}**(으)로 설정했습니다.",
	"moderation.slowmodeOff": "-# 슬로우모드를 비활성화했습니다.",
	"moderation.invalidSlowmode":
		"`0`, `off` 또는 `10s`, `5m`, `1h` 같은 시간을 사용하세요. 최대 6시간입니다.",
	"moderation.locked": "-# `@everyone`에 대해 채널을 잠갔습니다.",
	"moderation.unlocked": "-# `@everyone`에 대해 채널 잠금을 해제했습니다.",
	"moderation.hidden": "-# `@everyone`에게서 채널을 숨겼습니다.",
	"moderation.unhidden": "-# `@everyone`에게 채널을 다시 표시했습니다.",
	"moderation.channelUnsupported":
		"이 명령어는 이 채널 유형에서 사용할 수 없습니다.",
	"moderation.nickChanged":
		"-# **{user}**의 별명을 **{nick}**(으)로 변경했습니다.",
	"moderation.nickCleared": "-# **{user}**의 별명을 초기화했습니다.",
	"moderation.nickTooLong": "별명은 32자 이하여야 합니다.",
	"moderation.roleAdded": "-# **{user}**에게 {role} 역할을 추가했습니다.",
	"moderation.roleRemoved": "-# **{user}**에게서 {role} 역할을 제거했습니다.",
	"moderation.roleNotFound": "역할을 찾을 수 없습니다.",
	"moderation.roleEveryone": "`@everyone` 역할은 수정할 수 없습니다.",
	"moderation.roleManaged":
		"연동 서비스에서 관리하는 역할은 추가하거나 제거할 수 없습니다.",
	"moderation.roleHierarchy":
		"역할 계층 구조 때문에 이 역할을 관리할 수 없습니다.",
	"moderation.reasonOption": "사유 (선택)",
	"moderation.reasonLine": "-# **사유:** {reason}",

	"help.description": "명령어 목록 보기",
	"help.placeholder": "카테고리 선택",
	"help.category.utility": "유틸리티",
	"help.category.roleplay": "역할극",
	"help.category.moderation": "모더레이션",
	"help.category.settings": "봇 설정",
	"help.home": "홈",

	"roleplay.description": "역할극 GIF를 보냅니다",
	"roleplay.option": "사용할 대상 사용자",
	"roleplay.subcommand": "{action} GIF 보내기",

	"avatar.description": "사용자의 아바타를 봅니다",
	"banner.description": "사용자의 배너를 봅니다",
	"guildbanner.description": "서버 배너를 봅니다",
	"guildicon.description": "서버 아이콘을 봅니다",
	"utility.option": "볼 사용자",
	"utility.userNotFound": "사용자를 찾을 수 없습니다.",
	"utility.noBanner": "이 사용자에게는 배너가 없습니다.",
	"utility.noGuildBanner": "이 서버에는 배너가 없습니다.",
	"utility.noGuildIcon": "이 서버에는 아이콘이 없습니다.",
	"utility.unavailable": "이미지를 사용할 수 없습니다.",
};

export default ko;
