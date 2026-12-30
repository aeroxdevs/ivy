import fs from 'fs'
import path from 'path'
import {
  Colors,
  ContainerBuilder,
  MenuActionItemBuilder,
  MenuActionItemStyle,
  OverflowMenuBuilder,
  OverflowMenuGroupBuilder,
  SectionBuilder,
  SeparatorBuilder,
  TextDisplayBuilder,
  ThumbnailBuilder,
  ThumbnailSize,
  escapeMarkdown,
  type Client
} from 'discord.js'
import { SOURCE_CODE_URL } from '@/utils/help'
import { SUPPORT_SERVER_URL } from '@/utils/prefix'

interface PackageInfo {
  version?: string
  dependencies?: Record<string, string>
}

function cleanVersion(value: string | undefined): string | null {
  if (!value) return null
  const match = value.match(/\d+(?:\.\d+)*(?:[-+][\w.-]+)?/)
  return match?.[0] ?? null
}

function readPackage(): PackageInfo {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf8'))
  } catch {
    return {}
  }
}

export function buildBotInfoContainer(client: Client): ContainerBuilder {
  const user = client.user
  if (!user) throw new Error('Client user is not ready')

  const name = escapeMarkdown(user.displayName ?? user.username)
  const avatar = user.displayAvatarURL({ extension: 'png', size: 1024 })
  const packageInfo = readPackage()
  const version = cleanVersion(packageInfo.version) ?? '0.0.0'
  const discordVersion = cleanVersion(packageInfo.dependencies?.['discord.js']) ?? 'unknown'
  const created = Math.floor(user.createdTimestamp / 1000)

  const stats = [
    `> **Users** \`${client.users.cache.size}\``,
    `> **Servers** \`${client.guilds.cache.size}\``,
    `> **Created** <t:${created}:R>`
  ].join('\n')

  return new ContainerBuilder()
    .setAccentColor(Colors.White)
    .addSectionComponents(
      new SectionBuilder()
        .addTextDisplayComponents(
          new TextDisplayBuilder().setContent(
            `## ${name}\n-# **Developed and maintained by [Team Aerox](${SUPPORT_SERVER_URL})**`
          )
        )
        .setThumbnailAccessory(
          new ThumbnailBuilder()
            .setURL(avatar)
            .setDescription(`${name} avatar`)
            .setSize(ThumbnailSize.Medium)
        )
    )
    .addSeparatorComponents(new SeparatorBuilder())
    .addSectionComponents(
      new SectionBuilder()
        .addTextDisplayComponents(
          new TextDisplayBuilder().setContent('### Information'),
          new TextDisplayBuilder().setContent(stats)
        )
        .setOverflowMenuAccessory(
          new OverflowMenuBuilder().addGroups(
            new OverflowMenuGroupBuilder()
              .setLabel('Links')
              .addComponents(
                new MenuActionItemBuilder()
                  .setLabel('Source Code')
                  .setStyle(MenuActionItemStyle.Link)
                  .setURL(SOURCE_CODE_URL),
                new MenuActionItemBuilder()
                  .setLabel('Support Server')
                  .setStyle(MenuActionItemStyle.Link)
                  .setURL(SUPPORT_SERVER_URL)
              )
          )
        )
    )
    .addSeparatorComponents(new SeparatorBuilder())
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        `-# version ${version} · built with discord.js v${discordVersion}`
      )
    )
}
