import type { TranslationKey } from './en'

const ptBR: Record<TranslationKey, string> = {
  'ping.description': 'Verifica a latência do bot',
  'ping.calculating': 'Calculando latência...',
  'ping.title': '🏓 Pong!',
  'ping.latency': 'Latência',
  'ping.api': 'API',
  'ping.websocket': 'Minha latência de **websocket** é **{latency}** ms.',
  'ping.refresh': 'Atualizar',

  'language.description': 'Altera o idioma do bot',
  'language.option': 'Idioma a usar',
  'language.invalid': 'Esse idioma não é suportado.',
  'language.current': 'Idioma atual: {language}',
  'language.updated': 'Idioma alterado para {language}.',

  'permission.dev': 'Este comando é restrito aos desenvolvedores',
  'permission.admin': 'Este comando requer permissão de Administrador',
  'permission.staff': 'Este comando requer um cargo de equipe',
  'permission.denied': 'Você não tem permissão para usar este comando',

  'cooldown.command': 'Aguarde **{seconds}s** antes de usar este comando de novo',
  'cooldown.interaction': 'Aguarde **{seconds}s** antes de tentar de novo',

  'error.command': 'Ocorreu um erro ao executar o comando',
  'error.interaction': 'Ocorreu um erro ao processar a interação',
  'error.guildOnly': 'Este comando só pode ser usado em servidores.'
}

export default ptBR
