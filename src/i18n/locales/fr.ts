import type { TranslationKey } from './en'

const fr: Record<TranslationKey, string> = {
  'ping.description': 'Vérifie la latence du bot',
  'ping.calculating': 'Calcul de la latence...',
  'ping.title': '🏓 Pong !',
  'ping.latency': 'Latence',
  'ping.api': 'API',
  'ping.websocket': 'Ma latence **websocket** est de **{latency}** ms.',
  'ping.refresh': 'Actualiser',

  'language.description': 'Change la langue du bot',
  'language.option': 'Langue à utiliser',
  'language.invalid': "Cette langue n'est pas prise en charge.",
  'language.current': 'Langue actuelle : {language}',
  'language.updated': 'Langue changée en {language}.',

  'permission.dev': 'Cette commande est réservée aux développeurs',
  'permission.admin': 'Cette commande nécessite la permission Administrateur',
  'permission.staff': 'Cette commande nécessite un rôle de staff',
  'permission.denied': "Vous n'avez pas la permission d'utiliser cette commande",

  'cooldown.command': 'Attendez **{seconds}s** avant de réutiliser cette commande',
  'cooldown.interaction': 'Attendez **{seconds}s** avant de réessayer',

  'error.command': "Une erreur est survenue pendant l'exécution de la commande",
  'error.interaction': "Une erreur est survenue pendant le traitement de l'interaction",
  'error.guildOnly': 'Cette commande ne peut être utilisée que dans un serveur.',

  'prefix.description': 'Affiche ou change le préfixe du serveur',
  'prefix.set.description': 'Change le préfixe du serveur',
  'prefix.set.option': 'Nouveau préfixe pour ce serveur',
  'prefix.current': '{user} · [**Guild Prefix**]({url}) pour ce **serveur** est `{prefix}`',
  'prefix.changed': '{user} · [**Guild Prefix**]({url}) a été **changé** en `{prefix}`',
  'prefix.mention':
    '{user} Mon préfixe sur {guild} est **{prefix}**\nChange-le avec `{prefix}prefix set (prefix)`',
  'prefix.support': 'Serveur de support',
  'prefix.invalid': 'Le préfixe doit faire 1 à 10 caractères sans espaces.',
  'prefix.permission':
    'Vous avez besoin de la permission Gérer le serveur pour changer le préfixe.',
  'prefix.usage': 'Utilisez `{prefix}prefix set (prefix)` pour changer le préfixe.',

  'help.description': 'Voir la liste des commandes',
  'help.placeholder': 'Choisis une catégorie',
  'serverinfo.description': 'Affiche les informations de ce serveur',
  'serverinfo.defaultDescription':
    'Une communauté avec {members} membres, {text} salons texte et {voice} salons vocaux.',
  'serverinfo.information': 'Informations',
  'serverinfo.general': 'Général',
  'serverinfo.ownerLine': '**Propriétaire :** {owner}',
  'serverinfo.membersLine': '**{members} membres · {roles} rôles**',
  'serverinfo.channelsLine': '**Salons texte :** {text} · **Salons vocaux :** {voice}',
  'serverinfo.createdLine': '**Créé** {created}',
  'serverinfo.idLine': '**ID**: {id}',
  'serverinfo.icon': 'Icône',
  'serverinfo.banner': 'Bannière',
  'serverinfo.link': 'Lien du serveur',

  'userinfo.description': 'Affiche les informations de cet utilisateur',
  'userinfo.lastSeen': 'Vu pour la dernière fois dans [Ce message]({link})',
  'userinfo.optionUser': 'Utilisateur à afficher',
  'userinfo.optionQuery': 'ID ou nom d’utilisateur',
  'userinfo.notFound': 'Utilisateur introuvable',
  'userinfo.information': 'Informations',
  'userinfo.general': 'Général',
  'userinfo.highestRoleLine': '**Rôle le plus élevé :** {role}',
  'userinfo.statusLine': '**Statut :** {status}',
  'userinfo.boostingLine': '**Boost :** {boosting}',
  'userinfo.boostingSince': 'Depuis {since}',
  'userinfo.profileThemeLine': '**Thème du profil :** {color}',
  'userinfo.createdLine': '**Compte créé** {created}',
  'userinfo.idLine': '**ID**: {id}',
  'userinfo.avatar': 'Avatar',
  'userinfo.banner': 'Bannière',
  'userinfo.profile': 'Lien du profil',
  'userinfo.none': 'Aucun',
  'userinfo.status.online': 'En ligne',
  'userinfo.status.idle': 'Inactif',
  'userinfo.status.dnd': 'Ne pas déranger',
  'userinfo.status.offline': 'Hors ligne',

  'help.category.general': 'Général',
  'help.category.utility': 'Utilitaires',
  'help.category.settings': 'Paramètres du bot',
  'help.home': 'Accueil'
}

export default fr
