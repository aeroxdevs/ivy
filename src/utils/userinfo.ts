import {
  CollapsibleBuilder,
  CollapsibleItemBuilder,
  Colors,
  ContainerBuilder,
  MenuActionItemBuilder,
  MenuActionItemStyle,
  OverflowMenuBuilder,
  SectionBuilder,
  SeparatorBuilder,
  TextDisplayBuilder,
  ThumbnailBuilder
} from 'discord.js'
import { translate, type Locale, type TranslationKey } from '@/i18n'
import type { UserInfoTarget } from '@/services/userinfo'

export function buildUserInfoContainer(
  { user, member, lastMessageUrl }: UserInfoTarget,
  locale: Locale
): ContainerBuilder {
  const avatar = user.displayAvatarURL({ extension: 'png', size: 4096 })
  const banner = user.bannerURL({ extension: 'png', size: 4096 })
  const container = new ContainerBuilder().setAccentColor(Colors.White)

  const created = Math.floor(user.createdTimestamp / 1000)
  const profileUrl = `https://discord.com/users/${user.id}`
  const displayName = (member?.displayName ?? user.displayName).replace(/[[\]]/g, '\\$&')

  const header = [
    new TextDisplayBuilder().setContent(`## [${displayName}](${profileUrl}) (@${user.username})`)
  ]
  if (lastMessageUrl) {
    header.push(
      new TextDisplayBuilder().setContent(
        `> ${translate(locale, 'userinfo.lastSeen', { link: lastMessageUrl })}`
      )
    )
  }

  container.addSectionComponents(
    new SectionBuilder()
      .addTextDisplayComponents(...header)
      .setThumbnailAccessory(new ThumbnailBuilder().setURL(avatar).setDescription(user.username))
  )

  const highestRole = member?.roles.highest
  const role =
    highestRole && highestRole.id !== member?.guild.id
      ? `<@&${highestRole.id}>`
      : translate(locale, 'userinfo.none')

  const presenceStatus = member?.presence?.status
  const status = !member
    ? translate(locale, 'userinfo.none')
    : translate(
        locale,
        presenceStatus === 'online' || presenceStatus === 'idle' || presenceStatus === 'dnd'
          ? (`userinfo.status.${presenceStatus}` as TranslationKey)
          : 'userinfo.status.offline'
      )

  const boosting = member?.premiumSince
    ? translate(locale, 'userinfo.boostingSince', {
        since: `<t:${Math.floor(member.premiumSince.getTime() / 1000)}:R>`
      })
    : translate(locale, 'userinfo.none')

  const information = new CollapsibleItemBuilder()
    .setLabel(translate(locale, 'userinfo.information'))
    .setExpanded(true)
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        [
          translate(locale, 'userinfo.highestRoleLine', { role }),
          translate(locale, 'userinfo.statusLine', { status }),
          translate(locale, 'userinfo.boostingLine', { boosting }),
          translate(locale, 'userinfo.profileThemeLine', {
            color: user.hexAccentColor ?? translate(locale, 'userinfo.none')
          })
        ]
          .map((line) => `> -# ${line}`)
          .join('\n')
      )
    )

  const menuItems = [
    new MenuActionItemBuilder()
      .setStyle(MenuActionItemStyle.Link)
      .setLabel(translate(locale, 'userinfo.avatar'))
      .setURL(avatar),
    // shortcut: a user without a profile banner links to their avatar; upgrade when Discord gives a default banner URL
    new MenuActionItemBuilder()
      .setStyle(MenuActionItemStyle.Link)
      .setLabel(translate(locale, 'userinfo.banner'))
      .setURL(banner ?? avatar),
    new MenuActionItemBuilder()
      .setStyle(MenuActionItemStyle.Link)
      .setLabel(translate(locale, 'userinfo.profile'))
      .setURL(profileUrl)
  ]

  const general = new CollapsibleItemBuilder()
    .setLabel(translate(locale, 'userinfo.general'))
    .addSectionComponents(
      new SectionBuilder()
        .addTextDisplayComponents(
          new TextDisplayBuilder().setContent(
            [
              translate(locale, 'userinfo.createdLine', {
                created: `<t:${created}:D> · <t:${created}:R>`
              }),
              translate(locale, 'userinfo.idLine', { id: user.id })
            ]
              .map((line) => `-# ${line}`)
              .join('\n')
          )
        )
        .setOverflowMenuAccessory(
          new OverflowMenuBuilder().addGroups((group) => group.addComponents(...menuItems))
        )
    )

  return container
    .addSeparatorComponents(new SeparatorBuilder())
    .addCollapsibleComponents(new CollapsibleBuilder().addItems(information, general))
}
