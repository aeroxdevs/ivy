import {
  ActionRowBuilder,
  ChannelType,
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
  ThumbnailBuilder,
  type Guild
} from 'discord.js'
import { translate, type Locale } from '@/i18n'

export function buildServerInfoContainer(guild: Guild, locale: Locale): ContainerBuilder {
  const icon = guild.iconURL({ extension: 'png', size: 4096 })
  const banner = guild.bannerURL({ extension: 'png', size: 4096 })
  const container = new ContainerBuilder().setAccentColor(Colors.White)

  const textChannels = guild.channels.cache.filter(
    (channel) => channel.type === ChannelType.GuildText
  ).size
  const voiceChannels = guild.channels.cache.filter(
    (channel) => channel.type === ChannelType.GuildVoice
  ).size
  const created = Math.floor(guild.createdTimestamp / 1000)
  const description =
    guild.description ??
    translate(locale, 'serverinfo.defaultDescription', {
      members: guild.memberCount,
      text: textChannels,
      voice: voiceChannels
    })

  const headerTexts = [
    new TextDisplayBuilder().setContent(`## ${guild.name}`),
    new TextDisplayBuilder().setContent(
      description
        .split('\n')
        .map((line) => `> ${line}`)
        .join('\n')
    )
  ]

  if (icon) {
    container.addSectionComponents(
      new SectionBuilder()
        .addTextDisplayComponents(...headerTexts)
        .setThumbnailAccessory(new ThumbnailBuilder().setURL(icon).setDescription(guild.name))
    )
  } else {
    container.addTextDisplayComponents(...headerTexts)
  }

  const information = new CollapsibleItemBuilder()
    .setLabel(translate(locale, 'serverinfo.information'))
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        [
          translate(locale, 'serverinfo.ownerLine', { owner: `<@${guild.ownerId}>` }),
          translate(locale, 'serverinfo.membersLine', {
            members: guild.memberCount,
            roles: guild.roles.cache.size
          }),
          translate(locale, 'serverinfo.channelsLine', {
            text: textChannels,
            voice: voiceChannels
          })
        ]
          .map((line) => `> -# ${line}`)
          .join('\n')
      )
    )

  const general = new CollapsibleItemBuilder()
    .setLabel(translate(locale, 'serverinfo.general'))
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        [
          translate(locale, 'serverinfo.createdLine', {
            created: `<t:${created}:D> · <t:${created}:R>`
          }),
          translate(locale, 'serverinfo.idLine', { id: guild.id })
        ]
          .map((line) => `-# ${line}`)
          .join('\n')
      )
    )

  container
    .addSeparatorComponents(new SeparatorBuilder())
    .addCollapsibleComponents(new CollapsibleBuilder().addItems(information, general))

  const link = guild.vanityURLCode
    ? `https://discord.com/invite/${guild.vanityURLCode}`
    : `https://discord.com/channels/${guild.id}`

  const menuItems: MenuActionItemBuilder[] = []

  if (icon) {
    menuItems.push(
      new MenuActionItemBuilder()
        .setStyle(MenuActionItemStyle.Link)
        .setLabel(translate(locale, 'serverinfo.icon'))
        .setURL(icon)
    )
  }

  // shortcut: a server without a banner links to its icon or link; upgrade when Discord gives a default banner URL
  menuItems.push(
    new MenuActionItemBuilder()
      .setStyle(MenuActionItemStyle.Link)
      .setLabel(translate(locale, 'serverinfo.banner'))
      .setURL(banner ?? icon ?? link)
  )

  menuItems.push(
    new MenuActionItemBuilder()
      .setStyle(MenuActionItemStyle.Link)
      .setLabel(translate(locale, 'serverinfo.link'))
      .setURL(link)
  )

  return container
    .addSeparatorComponents(new SeparatorBuilder())
    .addActionRowComponents(
      new ActionRowBuilder<OverflowMenuBuilder>().addComponents(
        new OverflowMenuBuilder().addGroups((group) => group.addComponents(...menuItems))
      )
    )
}
