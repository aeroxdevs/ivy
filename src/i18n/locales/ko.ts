import type { TranslationKey } from './en'

const ko: Record<TranslationKey, string> = {
  'ping.description': '봇 지연 시간을 확인합니다',
  'ping.calculating': '지연 시간 계산 중...',
  'ping.title': '🏓 퐁!',
  'ping.latency': '지연 시간',
  'ping.api': 'API',
  'ping.websocket': '**웹소켓** 지연 시간은 **{latency}** ms입니다.',
  'ping.refresh': '새로고침',

  'language.description': '봇 언어를 변경합니다',
  'language.option': '사용할 언어',
  'language.invalid': '지원하지 않는 언어입니다.',
  'language.current': '현재 언어: {language}',
  'language.updated': '언어를 {language}(으)로 변경했습니다.',

  'permission.dev': '이 명령어는 개발자만 사용할 수 있습니다',
  'permission.admin': '이 명령어는 관리자 권한이 필요합니다',
  'permission.staff': '이 명령어는 스태프 역할이 필요합니다',
  'permission.denied': '이 명령어를 사용할 권한이 없습니다',

  'cooldown.command': '이 명령어를 다시 사용하려면 **{seconds}초** 기다리세요',
  'cooldown.interaction': '다시 시도하려면 **{seconds}초** 기다리세요',

  'error.command': '명령어 실행 중 오류가 발생했습니다',
  'error.interaction': '상호작용 처리 중 오류가 발생했습니다',
  'error.guildOnly': '이 명령어는 서버에서만 사용할 수 있습니다.'
}

export default ko
