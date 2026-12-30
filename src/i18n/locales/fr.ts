import type { TranslationKey } from "./en";

const fr: Record<TranslationKey, string> = {
	"ping.description": "Vérifie la latence du bot",
	"ping.calculating": "Calcul de la latence...",
	"ping.title": "🏓 Pong !",
	"ping.latency": "Latence",
	"ping.api": "API",
	"ping.websocket": "Ma latence **websocket** est de **{latency}** ms.",
	"ping.refresh": "Actualiser",

	"botinfo.description": "Voir les informations sur le bot",

	"language.description": "Change la langue du bot",
	"language.option": "Langue à utiliser",
	"language.invalid": "Cette langue n'est pas prise en charge.",
	"language.current": "Langue actuelle : {language}",
	"language.updated": "Langue changée en {language}.",

	"permission.dev": "Cette commande est réservée aux développeurs",
	"permission.admin": "Cette commande nécessite la permission Administrateur",
	"permission.staff": "Cette commande nécessite un rôle de staff",
	"permission.denied":
		"Vous n'avez pas la permission d'utiliser cette commande",

	"cooldown.command":
		"Attendez **{seconds}s** avant de réutiliser cette commande",
	"cooldown.interaction": "Attendez **{seconds}s** avant de réessayer",

	"error.command": "Une erreur est survenue pendant l'exécution de la commande",
	"error.interaction":
		"Une erreur est survenue pendant le traitement de l'interaction",
	"error.guildOnly":
		"Cette commande ne peut être utilisée que dans un serveur.",

	"prefix.description": "Affiche ou change le préfixe du serveur",
	"prefix.set.description": "Change le préfixe du serveur",
	"prefix.set.option": "Nouveau préfixe pour ce serveur",
	"prefix.current":
		"{user} · [**Guild Prefix**]({url}) pour ce **serveur** est `{prefix}`",
	"prefix.changed":
		"{user} · [**Guild Prefix**]({url}) a été **changé** en `{prefix}`",
	"prefix.mention":
		"{user} Mon préfixe sur {guild} est **{prefix}**\nChange-le avec `{prefix}prefix set (prefix)`",
	"prefix.support": "Serveur de support",
	"prefix.invalid": "Le préfixe doit faire 1 à 10 caractères sans espaces.",
	"prefix.permission":
		"Vous avez besoin de la permission Gérer le serveur pour changer le préfixe.",
	"prefix.usage":
		"Utilisez `{prefix}prefix set (prefix)` pour changer le préfixe.",

	"serverinfo.description": "Affiche les informations de ce serveur",
	"serverinfo.defaultDescription":
		"Une communauté avec {members} membres, {text} salons texte et {voice} salons vocaux.",
	"serverinfo.information": "Informations",
	"serverinfo.general": "Général",
	"serverinfo.ownerLine": "**Propriétaire :** {owner}",
	"serverinfo.membersLine": "**{members} membres · {roles} rôles**",
	"serverinfo.channelsLine":
		"**Salons texte :** {text} · **Salons vocaux :** {voice}",
	"serverinfo.createdLine": "**Créé** {created}",
	"serverinfo.idLine": "**ID**: {id}",
	"serverinfo.icon": "Icône",
	"serverinfo.banner": "Bannière",
	"serverinfo.link": "Lien du serveur",

	"userinfo.description": "Affiche les informations de cet utilisateur",
	"userinfo.lastSeen": "Vu pour la dernière fois dans [Ce message]({link})",
	"userinfo.optionUser": "Utilisateur à afficher",
	"userinfo.optionQuery": "ID ou nom d’utilisateur",
	"userinfo.notFound": "Utilisateur introuvable",
	"userinfo.information": "Informations",
	"userinfo.general": "Général",
	"userinfo.highestRoleLine": "**Rôle le plus élevé :** {role}",
	"userinfo.statusLine": "**Statut :** {status}",
	"userinfo.boostingLine": "**Boost :** {boosting}",
	"userinfo.boostingSince": "Depuis {since}",
	"userinfo.joinedLine": "**A rejoint** {joined}",
	"userinfo.createdLine": "**Compte créé** {created}",
	"userinfo.idLine": "**ID**: {id}",
	"userinfo.avatar": "Avatar",
	"userinfo.banner": "Bannière",
	"userinfo.profile": "Lien du profil",
	"userinfo.none": "Aucun",
	"userinfo.status.online": "En ligne",
	"userinfo.status.idle": "Inactif",
	"userinfo.status.dnd": "Ne pas déranger",
	"userinfo.status.offline": "Hors ligne",

	"moderation.userOption": "Utilisateur à modérer",
	"moderation.userIdOption": "ID ou mention de l’utilisateur",
	"moderation.timeOption": "Durée du timeout, par exemple 10m, 1h ou 1d",
	"ban.description": "Bannit un utilisateur du serveur",
	"unban.description": "Débannit un utilisateur du serveur",
	"mute.description": "Met un membre en timeout sur le serveur",
	"unmute.description": "Retire le timeout d’un membre",
	"moderation.banned": "-# **{user}** (`{id}`) a été banni.",
	"moderation.unbanned": "-# **{user}** (`{id}`) a été débanni.",
	"moderation.muted":
		"-# **{user}** (`{id}`) a été mis en timeout pour **{time}**.",
	"moderation.unmuted": "-# **{user}** (`{id}`) n’est plus en timeout.",
	"moderation.userNotFound": "Utilisateur introuvable.",
	"moderation.memberNotFound": "Membre introuvable sur ce serveur.",
	"moderation.permission":
		"Vous n’avez pas la permission de modérer les membres.",
	"moderation.botPermission":
		"Je n’ai pas la permission de modérer les membres.",
	"moderation.hierarchy":
		"Je ne peux pas modérer ce membre à cause de la hiérarchie des rôles.",
	"moderation.self": "Vous ne pouvez pas vous modérer vous-même.",
	"moderation.owner": "Je ne peux pas modérer le propriétaire du serveur.",
	"moderation.invalidTime":
		"Utilisez une durée comme `10m`, `1h` ou `1d`. Maximum 28 jours.",
	"moderation.notBanned": "Cet utilisateur n’est pas banni.",
	"moderation.failed": "Impossible de modérer cet utilisateur.",

	"kick.description": "Expulse un membre du serveur",
	"softban.description":
		"Bannit puis débannit un membre pour supprimer ses messages",
	"moderation.kicked": "-# **{user}** (`{id}`) a été expulsé.",
	"moderation.softbanned": "-# **{user}** (`{id}`) a été softbanni.",

	"purge.description": "Supprimer jusqu'à 100 messages récents",
	"purge.amountOption": "Nombre de messages à supprimer (1-100)",
	"slowmode.description": "Définir le mode lent du salon",
	"slowmode.timeOption": "Durée comme 0, off, 10s, 5m ou 1h (max 6h)",
	"lock.description": "Verrouiller le salon actuel pour @everyone",
	"unlock.description": "Déverrouiller le salon actuel pour @everyone",
	"hide.description": "Masquer le salon actuel à @everyone",
	"unhide.description": "Afficher le salon actuel à @everyone",
	"nick.description": "Modifier ou réinitialiser le pseudo d'un membre",
	"nick.nameOption": "Nouveau pseudo (laisser vide pour réinitialiser)",
	"role.description": "Ajouter ou retirer un rôle à un membre",
	"role.roleOption": "Rôle à basculer",
	"moderation.purged": "-# **{count}** message(s) supprimé(s).",
	"moderation.invalidAmount": "Entrez un nombre entre `1` et `100`.",
	"moderation.noMessages":
		"Aucun message supprimable trouvé (les messages de plus de 14 jours ne peuvent pas être supprimés en masse).",
	"moderation.slowmodeSet": "-# Mode lent défini sur **{time}**.",
	"moderation.slowmodeOff": "-# Mode lent désactivé.",
	"moderation.invalidSlowmode":
		"Utilisez `0`, `off` ou une durée comme `10s`, `5m` ou `1h`. Maximum : 6 heures.",
	"moderation.locked": "-# Salon verrouillé pour `@everyone`.",
	"moderation.unlocked": "-# Salon déverrouillé pour `@everyone`.",
	"moderation.hidden": "-# Salon masqué pour `@everyone`.",
	"moderation.unhidden": "-# Salon de nouveau visible pour `@everyone`.",
	"moderation.channelUnsupported":
		"Cette commande ne peut pas être utilisée dans ce type de salon.",
	"moderation.nickChanged": "-# Pseudo de **{user}** changé en **{nick}**.",
	"moderation.nickCleared": "-# Pseudo de **{user}** réinitialisé.",
	"moderation.nickTooLong": "Le pseudo doit contenir 32 caractères maximum.",
	"moderation.roleAdded": "-# {role} ajouté à **{user}**.",
	"moderation.roleRemoved": "-# {role} retiré de **{user}**.",
	"moderation.roleNotFound": "Rôle introuvable.",
	"moderation.roleEveryone": "Vous ne pouvez pas modifier le rôle `@everyone`.",
	"moderation.roleManaged":
		"Je ne peux pas attribuer ou retirer un rôle géré par une intégration.",
	"moderation.roleHierarchy":
		"Je ne peux pas gérer ce rôle en raison de la hiérarchie des rôles.",
	"moderation.reasonOption": "Raison (facultatif)",
	"moderation.reasonLine": "-# **Raison :** {reason}",

	"help.description": "Voir la liste des commandes",
	"help.placeholder": "Choisis une catégorie",
	"help.category.utility": "Utilitaires",
	"help.category.roleplay": "Roleplay",
	"help.category.moderation": "Modération",
	"help.category.settings": "Paramètres du bot",
	"help.home": "Accueil",

	"roleplay.description": "Envoyer un GIF roleplay",
	"roleplay.option": "Utilisateur ciblé",
	"roleplay.subcommand": "Envoyer un GIF de {action}",

	"avatar.description": "Voir l'avatar d'un utilisateur",
	"banner.description": "Voir la bannière d'un utilisateur",
	"guildbanner.description": "Voir la bannière du serveur",
	"guildicon.description": "Voir l'icône du serveur",
	"utility.option": "Utilisateur à afficher",
	"utility.userNotFound": "Utilisateur introuvable.",
	"utility.noBanner": "Cet utilisateur n'a pas de bannière.",
	"utility.noGuildBanner": "Ce serveur n'a pas de bannière.",
	"utility.noGuildIcon": "Ce serveur n'a pas d'icône.",
	"utility.unavailable": "Image indisponible.",
};

export default fr;
