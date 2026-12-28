<p align="center">
  <img src="assets/banner.png" alt="Ivy banner" width="100%" />
</p>

<h1 align="center">Ivy</h1>

<p align="center">
  A multipurpose Discord bot. Open source and built for everyone.
</p>

<p align="center">
  <a href="#status"><img src="https://img.shields.io/badge/status-in%20development-orange?style=flat-square" alt="Status" /></a>
  <a href="#license"><img src="https://img.shields.io/badge/license-GPL--3.0-blue?style=flat-square" alt="License" /></a>
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/discord.js-14-5865F2?style=flat-square&logo=discord&logoColor=white" alt="discord.js" />
  <img src="https://img.shields.io/badge/Node.js-20%2B-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/pnpm-9-F69220?style=flat-square&logo=pnpm&logoColor=white" alt="pnpm" />
  <img src="https://img.shields.io/badge/MongoDB-8-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB" />
</p>

<p align="center">
  <a href="https://shinoholic.bond"><img src="https://img.shields.io/badge/shinoholic-000000?style=flat-square" alt="shinoholic" /></a>
  <a href="https://aeroxdevs.in"><img src="https://img.shields.io/badge/AeroX-ff69b4?style=flat-square" alt="AeroX" /></a>
  <img src="https://img.shields.io/badge/open%20source-yes-brightgreen?style=flat-square" alt="Open source" />
</p>

---

## About

Ivy is a multipurpose Discord bot written in TypeScript with discord.js. It is an open source project by [shinoholic](https://shinoholic.bond), developed under [AeroX](https://aeroxdevs.in).

The goal is simple: one bot that covers the everyday needs of a Discord server. Moderation, utility, and community features will all live in one place, with a clean command system, server settings, and multi-language support behind them.

---

## Invite

Add Ivy to your Discord server with this link:

https://discord.com/oauth2/authorize?client_id=1587037831132479621

---

## Status

Ivy is in active development. The core framework is in place, but the bot is not ready for production use yet.

What is stable today:

- Command loading for prefix, slash, and context menu commands.
- Permission levels by folder: developer, admin, staff, and member.
- Cooldowns per user, per server, or global.
- Per-server settings stored in MongoDB.
- Localization with ten languages and a per-server language setting.
- Environment validation at startup.
- Automatic command deploy and sync on startup.
- Interaction handlers for buttons, modals, and select menus.

More features are on the way. Things may change or break between commits.

---

## Getting Started

### Requirements

- Node.js 20 or newer
- pnpm 9 or newer
- A MongoDB database
- A Discord bot token

### Setup

1. Clone the repository.

   ```bash
   git clone https://github.com/shinoholic/ivy.git
   cd ivy
   ```

2. Install dependencies.

   ```bash
   pnpm install
   ```

3. Create your environment file.

   ```bash
   cp .env.example .env
   ```

4. Fill in `.env`.

5. Start the bot in development mode.

   ```bash
   pnpm dev
   ```

### Production

```bash
pnpm build
pnpm start
```

---

## Tech Stack

| Tool | Use |
| --- | --- |
| TypeScript | Language |
| discord.js | Discord API library |
| MongoDB and Mongoose | Per-server data |
| Zod | Environment validation |
| tsup and tsx | Build and dev runner |
| ESLint and Prettier | Lint and formatting |
| pnpm | Package manager |

---

## Languages

Ivy speaks ten languages. Each server can pick its own with the `/language` command.

`de`, `en`, `es`, `fr`, `hi`, `ja`, `ko`, `pl`, `pt-BR`, `ru`

---

## License

Ivy is free software under the GNU General Public License v3.0 or later. See the [LICENSE](LICENSE) file for the full terms.

---

<p align="center">
  Built with care by <a href="https://shinoholic.bond">shinoholic</a> under <a href="https://aeroxdevs.in"><strong>AeroX</strong></a>
</p>
