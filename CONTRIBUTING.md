# Contributing to Ivy

Thanks for your interest in Ivy. Contributions of any size are welcome: bug fixes, new features, translations, and documentation.

---

## Contents

- [1. Introduction](#1-introduction)
  - [1.1 Why these guidelines exist](#11-why-these-guidelines-exist)
  - [1.2 What we look for](#12-what-we-look-for)
- [2. Ground Rules](#2-ground-rules)
- [3. Your First Contribution](#3-your-first-contribution)
- [4. Getting Started](#4-getting-started)
  - [4.1 Set up your environment](#41-set-up-your-environment)
  - [4.2 Checks](#42-checks)
  - [4.3 Style](#43-style)
  - [4.4 Scripts](#44-scripts)
  - [4.5 Keep dependencies up to date](#45-keep-dependencies-up-to-date)
  - [4.6 Contribute changes](#46-contribute-changes)
  - [4.7 Make a clean pull request](#47-make-a-clean-pull-request)
  - [4.8 Report a bug](#48-report-a-bug)
  - [4.9 Suggest a feature](#49-suggest-a-feature)
- [5. Code Review Process](#5-code-review-process)
- [6. AI-Assisted Contributions](#6-ai-assisted-contributions)
- [7. Community](#7-community)

---

## 1. Introduction

Ivy is an open source Discord bot by [shinoholic](https://shino.bond), developed under [AeroX](https://aeroxdevs.in). Everyone who works on Ivy does so with their own time. Following these guidelines makes issues and pull requests faster to read, test, and merge.

### 1.1 Why these guidelines exist

A clear issue or pull request saves time for everyone. It helps us understand the problem, review the change faster, and answer you sooner. The goal is to review every issue and pull request in a reasonable time.

### 1.2 What we look for

- Bug fixes.
- Feature improvements.
- New features that are useful to many servers, not only your own.
- Documentation fixes.
- Translation fixes for any of the supported languages.

---

## 2. Ground Rules

1. Keep the code working on Windows, macOS, and Linux.
2. Use Node.js 20 or newer and pnpm 9 or newer.
3. Run `pnpm typecheck`, `pnpm lint`, and `pnpm build` before you open a pull request.
4. Open an issue before you start a large feature. Explain why it is useful to many servers.
5. Do not add commands, events, or services without approval in an issue.
6. Keep the bot free of global pings unless the command needs them.
7. When you add user-facing text, add the translation keys to all ten locales under `src/i18n/locales`.
8. Be respectful and welcoming to new contributors from all backgrounds.

---

## 3. Your First Contribution

New to the project? Look at the [Issues](https://github.com/shinoholic/ivy/issues) page.

- Issues with the `good first issue` label are small tasks. They often only touch a few files.
- Issues with the `help wanted` label are open for anyone to take. They may need more work.

If you are new to pull requests, this free guide can help: [How to Contribute to an Open Source Project on GitHub](https://app.egghead.io/playlists/how-to-contribute-to-an-open-source-project-on-github).

Ask for help if you are stuck. Everyone was new at some point.

---

## 4. Getting Started

### 4.1 Set up your environment

You need:

- Node.js 20 or newer
- pnpm 9 or newer
- Git
- A MongoDB database
- A Discord bot token for local testing

Steps:

1. Fork the repository on GitHub.
2. Clone your fork and enter the folder.

   ```bash
   git clone https://github.com/<your-name>/ivy.git
   cd ivy
   ```

3. Install dependencies.

   ```bash
   pnpm install
   ```

4. Create your environment file and fill it in.

   ```bash
   cp .env.example .env
   ```

5. Start the bot in development mode.

   ```bash
   pnpm dev
   ```

Do not commit your `.env` file, bot token, or database URL.

### 4.2 Checks

There is no test runner yet. These checks must pass for every change:

```bash
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
```

Pull requests that fail these checks will not be merged.

When you change command or event behavior, also test the bot on a test server. A check does not prove the command works in Discord.

### 4.3 Style

Ivy uses Prettier for formatting and ESLint for code quality.

- Format your files with `pnpm format`.
- Fix lint errors with `pnpm lint`.
- Match the existing code: TypeScript strictness, the handler structure, and the `src/commands/<type>/<category>/` folder layout. Put commands in `Utility`, `Roleplay`, or `BotSettings` under `prefix` or `slash`.

### 4.4 Scripts

| Command | Use |
| --- | --- |
| `pnpm dev` | Start the bot and reload on file changes |
| `pnpm build` | Build `dist/` with tsup |
| `pnpm start` | Run the built bot with Node.js |
| `pnpm typecheck` | Run the TypeScript compiler without output |
| `pnpm lint` | Run ESLint on `src` |
| `pnpm format` | Format `src` with Prettier |
| `pnpm format:check` | Check formatting without changes |

### 4.5 Keep dependencies up to date

If `package.json` or `pnpm-lock.yaml` changes after you pull, run `pnpm install`. Do not upgrade dependencies in the same pull request as a feature or fix unless the change needs it.

### 4.6 Contribute changes

1. Create a new branch in your fork.
2. Make your changes.
3. Run the checks from section 4.2.
4. Commit with a clear message in the project format. See [Commit messages](#commit-messages) below.
5. Push your branch and open a pull request against `main`.

Describe what changed and why. Link the related issue if one exists. If your change affects how the bot behaves, open an issue first so we can talk about it before you spend time.

Releases are made by the maintainers when the version in `package.json` changes. You do not need to edit the version.

#### Commit messages

Every commit message must use this format:

```
<type>: <short summary>
```

Rules:

- Write the type in lowercase, then a colon, then one space.
- Do not add a scope in parentheses.
- Write the summary in lowercase, in the imperative form, with no period at the end.
- Keep the summary short and clear. One line is usually enough.

Allowed types:

| Type | Use |
| --- | --- |
| `update` | New features and changes to existing behavior |
| `fix` | Bug fixes |
| `feat` | New features, as an alternative to `update` |
| `chore` | Maintenance, docs, or small cleanup |
| `ci` | GitHub Actions workflows |
| `docs` | Documentation only |
| `refactor` | Code cleanup without behavior changes |
| `style` | Formatting only, no logic changes |

Examples:

```
update: add jsk alias for dokdo
fix: stop reply ping in help command
chore: add CONTRIBUTING.md
ci: release only when package version changes
```

### 4.7 Make a clean pull request

A clean pull request is small, focused, and easy to review. Follow these steps:

1. Start from the latest `main` branch before you create your branch.

   ```bash
   git checkout main
   git pull origin main
   git checkout -b fix/help-reply-ping
   ```

2. Make one pull request for one change. Do not mix unrelated fixes, features, formatting, or dependency updates.
3. Keep the diff small. Change only the files the task needs. Do not reformat untouched files.
4. Run all checks from section 4.2 before you push.
5. Rebase or merge `main` into your branch when `main` changes. Resolve conflicts locally before you ask for review.
6. Push your branch and open the pull request against `main`.

Write the pull request clearly:

- Use a short title in the commit style, such as `fix: stop reply ping in help command`.
- Say what changed and why.
- Link the related issue, for example `Closes #12`.
- List the checks you ran.
- Add screenshots or a short video for command or UI changes.
- Mention anything you could not test.

Before you ask for review:

- Check `Files changed` on GitHub. Make sure only the files for your change are there.
- Remove secrets, `.env` files, debug logs, and unused code.
- Keep commits small and clear. Maintainers may squash them on merge.
- Reply to review comments and keep your branch up to date.
- Do not force push after a reviewer starts reading unless they ask you to.
- Do not edit the version in `package.json`. Maintainers do this for releases.
- Delete your branch after the pull request is merged.

### 4.8 Report a bug

Open an issue on the [Issues](https://github.com/shinoholic/ivy/issues) page and include:

- What you did.
- What you expected.
- What happened instead.
- The command or event name.
- Your Node.js version.
- The error or log output, with any tokens removed.

### 4.9 Suggest a feature

Open an issue before you write code. Describe the feature, how you would use it, how it should work, and why many servers would benefit from it.

Features that only help one server or one person may not be accepted.

---

## 5. Code Review Process

The maintainers look at issues and pull requests on a regular basis. Decisions are made by the maintainers, and the project owner has the final say.

### 5.1 Issues

We check each issue to confirm the bug or to judge whether the feature is useful. If we have questions, we reply as soon as we can. Most issues get a decision within a week.

### 5.2 Pull Requests

1. You open a pull request.
2. A maintainer reviews and tests it, usually within a week.
3. We may ask for changes. Reply within a week, or we may close the pull request.
4. When the review is approved, we merge it into `main`.

### 5.3 New features and improvements

A change is a **new feature** if it changes how an existing part of Ivy works or changes the user experience in a large way. Small changes, fixes, and polish are **improvements**. The project owner decides which one your pull request is.

---

## 6. AI-Assisted Contributions

AI tools are allowed, but you must use them with care.

- You must own the change. Read, understand, and check every line before you submit it.
- Test your change. Run all checks and test the bot on a test server when the change affects behavior.
- Write a clear pull request. Explain what changed and why. Do not send raw AI output.
- Do not open many small or unrelated pull requests at once. Keep each pull request focused.
- Low-effort, broken, or untested pull requests will be closed.

The same review rules apply to all pull requests, with or without AI help.

---

## 7. Community

Use the [Issues](https://github.com/shinoholic/ivy/issues) page for bugs and feature ideas. Be clear, be kind, and assume good intent. Harassment or disrespect is not welcome.

---

<p align="center">
  Built with care by <a href="https://shino.bond">shinoholic</a> under <a href="https://aeroxdevs.in"><strong>AeroX</strong></a>
</p>
