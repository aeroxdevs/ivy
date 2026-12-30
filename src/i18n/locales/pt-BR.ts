import type { TranslationKey } from "./en";

const ptBR: Record<TranslationKey, string> = {
	"ping.description": "Verifica a latência do bot",
	"ping.calculating": "Calculando latência...",
	"ping.title": "🏓 Pong!",
	"ping.latency": "Latência",
	"ping.api": "API",
	"ping.websocket": "Minha latência de **websocket** é **{latency}** ms.",
	"ping.refresh": "Atualizar",

	"botinfo.description": "Ver informações sobre o bot",

	"language.description": "Altera o idioma do bot",
	"language.option": "Idioma a usar",
	"language.invalid": "Esse idioma não é suportado.",
	"language.current": "Idioma atual: {language}",
	"language.updated": "Idioma alterado para {language}.",

	"permission.dev": "Este comando é restrito aos desenvolvedores",
	"permission.admin": "Este comando requer permissão de Administrador",
	"permission.staff": "Este comando requer um cargo de equipe",
	"permission.denied": "Você não tem permissão para usar este comando",

	"cooldown.command":
		"Aguarde **{seconds}s** antes de usar este comando de novo",
	"cooldown.interaction": "Aguarde **{seconds}s** antes de tentar de novo",

	"error.command": "Ocorreu um erro ao executar o comando",
	"error.interaction": "Ocorreu um erro ao processar a interação",
	"error.guildOnly": "Este comando só pode ser usado em servidores.",

	"prefix.description": "Veja ou altere o prefixo do servidor",
	"prefix.set.description": "Altera o prefixo do servidor",
	"prefix.set.option": "Novo prefixo para este servidor",
	"prefix.current":
		"{user} · [**Guild Prefix**]({url}) deste **servidor** é `{prefix}`",
	"prefix.changed":
		"{user} · [**Guild Prefix**]({url}) foi **alterado** para `{prefix}`",
	"prefix.mention":
		"{user} Meu prefixo em {guild} é **{prefix}**\nAltere com `{prefix}prefix set (prefix)`",
	"prefix.support": "Servidor de suporte",
	"prefix.invalid":
		"O prefixo deve ter 1 a 10 caracteres e não pode conter espaços.",
	"prefix.permission":
		"Você precisa da permissão Gerenciar servidor para alterar o prefixo.",
	"prefix.usage": "Use `{prefix}prefix set (prefix)` para alterar o prefixo.",

	"serverinfo.description": "Veja informações deste servidor",
	"serverinfo.defaultDescription":
		"Uma comunidade com {members} membros, {text} canais de texto e {voice} canais de voz.",
	"serverinfo.information": "Informações",
	"serverinfo.general": "Geral",
	"serverinfo.ownerLine": "**Dono:** {owner}",
	"serverinfo.membersLine": "**{members} membros · {roles} cargos**",
	"serverinfo.channelsLine":
		"**Canais de texto:** {text} · **Canais de voz:** {voice}",
	"serverinfo.createdLine": "**Criado** {created}",
	"serverinfo.idLine": "**ID**: {id}",
	"serverinfo.icon": "Ícone",
	"serverinfo.banner": "Banner",
	"serverinfo.link": "Link do servidor",

	"userinfo.description": "Veja informações deste usuário",
	"userinfo.lastSeen": "Visto por último em [Esta mensagem]({link})",
	"userinfo.optionUser": "Usuário para ver",
	"userinfo.optionQuery": "ID ou nome de usuário",
	"userinfo.notFound": "Usuário não encontrado",
	"userinfo.information": "Informações",
	"userinfo.general": "Geral",
	"userinfo.highestRoleLine": "**Maior cargo:** {role}",
	"userinfo.statusLine": "**Status:** {status}",
	"userinfo.boostingLine": "**Impulsionando:** {boosting}",
	"userinfo.boostingSince": "Desde {since}",
	"userinfo.joinedLine": "**Entrou** {joined}",
	"userinfo.createdLine": "**Conta criada** {created}",
	"userinfo.idLine": "**ID**: {id}",
	"userinfo.avatar": "Avatar",
	"userinfo.banner": "Banner",
	"userinfo.profile": "Link do perfil",
	"userinfo.none": "Nenhum",
	"userinfo.status.online": "Online",
	"userinfo.status.idle": "Ausente",
	"userinfo.status.dnd": "Não perturbe",
	"userinfo.status.offline": "Offline",

	"moderation.userOption": "Usuário para moderar",
	"moderation.userIdOption": "ID ou menção do usuário",
	"moderation.timeOption": "Duração do timeout, por exemplo 10m, 1h ou 1d",
	"ban.description": "Bane um usuário do servidor",
	"unban.description": "Desbane um usuário do servidor",
	"mute.description": "Aplica timeout em um membro no servidor",
	"unmute.description": "Remove o timeout de um membro",
	"moderation.banned": "-# **{user}** (`{id}`) foi banido.",
	"moderation.unbanned": "-# **{user}** (`{id}`) foi desbanido.",
	"moderation.muted": "-# **{user}** (`{id}`) foi silenciado por **{time}**.",
	"moderation.unmuted": "-# **{user}** (`{id}`) foi dessilenciado.",
	"moderation.userNotFound": "Usuário não encontrado.",
	"moderation.memberNotFound": "Membro não encontrado neste servidor.",
	"moderation.permission": "Você não tem permissão para moderar membros.",
	"moderation.botPermission": "Eu não tenho permissão para moderar membros.",
	"moderation.hierarchy":
		"Não posso moderar este membro por causa da hierarquia de cargos.",
	"moderation.self": "Você não pode moderar a si mesmo.",
	"moderation.owner": "Não posso moderar o dono do servidor.",
	"moderation.invalidTime":
		"Use um tempo como `10m`, `1h` ou `1d`. O máximo é 28 dias.",
	"moderation.notBanned": "Este usuário não está banido.",
	"moderation.failed": "Não foi possível moderar este usuário.",

	"kick.description": "Expulsa um membro do servidor",
	"softban.description": "Bane e desbane um membro para apagar suas mensagens",
	"moderation.kicked": "-# **{user}** (`{id}`) foi expulso.",
	"moderation.softbanned": "-# **{user}** (`{id}`) foi softbanido.",

	"purge.description": "Apagar até 100 mensagens recentes",
	"purge.amountOption": "Número de mensagens para apagar (1-100)",
	"slowmode.description": "Definir o modo lento do canal",
	"slowmode.timeOption": "Duração como 0, off, 10s, 5m ou 1h (máx. 6h)",
	"lock.description": "Trancar o canal atual para @everyone",
	"unlock.description": "Destrancar o canal atual para @everyone",
	"hide.description": "Ocultar o canal atual de @everyone",
	"unhide.description": "Mostrar o canal atual para @everyone",
	"nick.description": "Alterar ou redefinir o apelido de um membro",
	"nick.nameOption": "Novo apelido (deixe vazio para redefinir)",
	"role.description": "Adicionar ou remover um cargo de um membro",
	"role.roleOption": "Cargo para alternar",
	"moderation.purged": "-# **{count}** mensagem(ns) apagada(s).",
	"moderation.invalidAmount": "Digite um número entre `1` e `100`.",
	"moderation.noMessages":
		"Nenhuma mensagem apagável encontrada (mensagens com mais de 14 dias não podem ser apagadas em massa).",
	"moderation.slowmodeSet": "-# Modo lento definido para **{time}**.",
	"moderation.slowmodeOff": "-# Modo lento desativado.",
	"moderation.invalidSlowmode":
		"Use `0`, `off` ou um tempo como `10s`, `5m` ou `1h`. O máximo é 6 horas.",
	"moderation.locked": "-# Canal trancado para `@everyone`.",
	"moderation.unlocked": "-# Canal destrancado para `@everyone`.",
	"moderation.hidden": "-# Canal ocultado de `@everyone`.",
	"moderation.unhidden": "-# Canal visível novamente para `@everyone`.",
	"moderation.channelUnsupported":
		"Este comando não pode ser usado neste tipo de canal.",
	"moderation.nickChanged":
		"-# Apelido de **{user}** alterado para **{nick}**.",
	"moderation.nickCleared": "-# Apelido de **{user}** redefinido.",
	"moderation.nickTooLong": "O apelido deve ter 32 caracteres ou menos.",
	"moderation.roleAdded": "-# Adicionado {role} a **{user}**.",
	"moderation.roleRemoved": "-# Removido {role} de **{user}**.",
	"moderation.roleNotFound": "Cargo não encontrado.",
	"moderation.roleEveryone": "Você não pode modificar o cargo `@everyone`.",
	"moderation.roleManaged":
		"Não posso atribuir ou remover um cargo gerenciado por integração.",
	"moderation.roleHierarchy":
		"Não posso gerenciar este cargo por causa da hierarquia de cargos.",
	"moderation.reasonOption": "Motivo (opcional)",
	"moderation.reasonLine": "-# **Motivo:** {reason}",

	"help.description": "Ver a lista de comandos",
	"help.placeholder": "Selecione uma categoria",
	"help.category.utility": "Utilidades",
	"help.category.roleplay": "Roleplay",
	"help.category.moderation": "Moderação",
	"help.category.settings": "Configurações do bot",
	"help.home": "Início",

	"roleplay.description": "Enviar um GIF de roleplay",
	"roleplay.option": "Usuário para usar",
	"roleplay.subcommand": "Enviar um GIF de {action}",

	"avatar.description": "Ver o avatar de um usuário",
	"banner.description": "Ver o banner de um usuário",
	"guildbanner.description": "Ver o banner do servidor",
	"guildicon.description": "Ver o ícone do servidor",
	"utility.option": "Usuário para ver",
	"utility.userNotFound": "Usuário não encontrado.",
	"utility.noBanner": "Este usuário não tem banner.",
	"utility.noGuildBanner": "Este servidor não tem banner.",
	"utility.noGuildIcon": "Este servidor não tem ícone.",
	"utility.unavailable": "Imagem indisponível.",
};

export default ptBR;
