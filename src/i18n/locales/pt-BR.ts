import type { TranslationKey } from './en'

const ptBR: Record<TranslationKey, string> = {
  'ping.description': 'Verifica a latência do bot',
  'ping.calculating': 'Calculando latência...',
  'ping.title': '🏓 Pong!',
  'ping.latency': 'Latência',
  'ping.api': 'API',
  'ping.websocket': 'Minha latência de **websocket** é **{latency}** ms.',
  'ping.refresh': 'Atualizar',

  'botinfo.description': 'Ver informações sobre o bot',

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
  'error.guildOnly': 'Este comando só pode ser usado em servidores.',

  'prefix.description': 'Veja ou altere o prefixo do servidor',
  'prefix.set.description': 'Altera o prefixo do servidor',
  'prefix.set.option': 'Novo prefixo para este servidor',
  'prefix.current': '{user} · [**Guild Prefix**]({url}) deste **servidor** é `{prefix}`',
  'prefix.changed': '{user} · [**Guild Prefix**]({url}) foi **alterado** para `{prefix}`',
  'prefix.mention':
    '{user} Meu prefixo em {guild} é **{prefix}**\nAltere com `{prefix}prefix set (prefix)`',
  'prefix.support': 'Servidor de suporte',
  'prefix.invalid': 'O prefixo deve ter 1 a 10 caracteres e não pode conter espaços.',
  'prefix.permission': 'Você precisa da permissão Gerenciar servidor para alterar o prefixo.',
  'prefix.usage': 'Use `{prefix}prefix set (prefix)` para alterar o prefixo.',

  'serverinfo.description': 'Veja informações deste servidor',
  'serverinfo.defaultDescription':
    'Uma comunidade com {members} membros, {text} canais de texto e {voice} canais de voz.',
  'serverinfo.information': 'Informações',
  'serverinfo.general': 'Geral',
  'serverinfo.ownerLine': '**Dono:** {owner}',
  'serverinfo.membersLine': '**{members} membros · {roles} cargos**',
  'serverinfo.channelsLine': '**Canais de texto:** {text} · **Canais de voz:** {voice}',
  'serverinfo.createdLine': '**Criado** {created}',
  'serverinfo.idLine': '**ID**: {id}',
  'serverinfo.icon': 'Ícone',
  'serverinfo.banner': 'Banner',
  'serverinfo.link': 'Link do servidor',

  'userinfo.description': 'Veja informações deste usuário',
  'userinfo.lastSeen': 'Visto por último em [Esta mensagem]({link})',
  'userinfo.optionUser': 'Usuário para ver',
  'userinfo.optionQuery': 'ID ou nome de usuário',
  'userinfo.notFound': 'Usuário não encontrado',
  'userinfo.information': 'Informações',
  'userinfo.general': 'Geral',
  'userinfo.highestRoleLine': '**Maior cargo:** {role}',
  'userinfo.statusLine': '**Status:** {status}',
  'userinfo.boostingLine': '**Impulsionando:** {boosting}',
  'userinfo.boostingSince': 'Desde {since}',
  'userinfo.profileThemeLine': '**Tema do perfil:** {color}',
  'userinfo.createdLine': '**Conta criada** {created}',
  'userinfo.idLine': '**ID**: {id}',
  'userinfo.avatar': 'Avatar',
  'userinfo.banner': 'Banner',
  'userinfo.profile': 'Link do perfil',
  'userinfo.none': 'Nenhum',
  'userinfo.status.online': 'Online',
  'userinfo.status.idle': 'Ausente',
  'userinfo.status.dnd': 'Não perturbe',
  'userinfo.status.offline': 'Offline',

  'help.description': 'Ver a lista de comandos',
  'help.placeholder': 'Selecione uma categoria',
  'help.category.utility': 'Utilidades',
  'help.category.roleplay': 'Roleplay',
  'help.category.settings': 'Configurações do bot',
  'help.home': 'Início',

  'roleplay.description': 'Enviar um GIF de roleplay',
  'roleplay.option': 'Usuário para usar',
  'roleplay.subcommand': 'Enviar um GIF de {action}',

  'avatar.description': 'Ver o avatar de um usuário',
  'banner.description': 'Ver o banner de um usuário',
  'guildbanner.description': 'Ver o banner do servidor',
  'guildicon.description': 'Ver o ícone do servidor',
  'utility.option': 'Usuário para ver',
  'utility.userNotFound': 'Usuário não encontrado.',
  'utility.noBanner': 'Este usuário não tem banner.',
  'utility.noGuildBanner': 'Este servidor não tem banner.',
  'utility.noGuildIcon': 'Este servidor não tem ícone.',
  'utility.unavailable': 'Imagem indisponível.'
}

export default ptBR
