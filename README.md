# Assistant

A workspace for using [Claude Code](https://claude.com/claude-code) as a personal assistant. Open a session here, describe a task, and Claude handles it with whatever MCP servers you've connected (email, calendar, expenses, and so on). It gets better at your tasks over time.

## How it works

Every Claude Code session starts with no memory of the last one. This workspace gives sessions two kinds of memory, and each session keeps them up to date as part of its work:

- **Learnings** (`desk/learnings/`): what's true. Your preferences, rules, decisions, account details, tool quirks, and anything still pending. Each file gets one line in `desk/index.md`, which every session reads first to find what's relevant.
- **Skills** (`.claude/skills/`): how to do a recurring task, step by step. When a task keeps coming up and has a specific process, Claude offers to turn it into a skill. Once you say yes, future sessions follow it, and fix it when a step turns out wrong.

A skill holds the steps and reads your specifics from learnings. A skill for filing expenses, for example, knows the process, while a learnings file holds which budget each kind of expense goes to.

Sessions are also told to keep notes sparse: only what a future session would otherwise get wrong or have to ask you again.

[`AGENTS.md`](AGENTS.md) has the full instructions every session follows.

## Setup

Requires [mise](https://mise.jdx.dev). After cloning:

```bash
mise run setup
```

This installs the pinned tools (Bun) and packages, sets up the git hooks, and creates your personal files (`desk/` and `.mcp.json`). Pin tools that only your machine needs, such as the Claude CLI, in `mise.local.toml` (gitignored).

Then open the folder in Claude Code, start a session, and describe a task.

## Layout

| Path              | What it holds                                       | In git? |
| ----------------- | --------------------------------------------------- | ------- |
| Root              | Setup: tooling, config, `AGENTS.md`                 | Yes     |
| `desk/`           | Everything personal: notes, drafts, data, learnings | No      |
| `.claude/skills/` | Your skills                                         | No      |
| `.mcp.json`       | Your MCP servers                                    | No      |
| `mise.local.toml` | Your machine-specific tool pins                     | No      |

Everything personal is gitignored, so you can fork this repo and keep your own data private.

## Adding an MCP server

```bash
claude mcp add --scope project --transport http <name> <url>
```

Start a new session to load it, then approve it and sign in when asked. Or just ask a session to add one.

## Checks

- `bun run check`: lint (oxlint) and format check (oxfmt).
- `bun run format`: fix formatting.
- On commit, staged files are linted and formatted, and the message must be a single [Conventional Commits](https://www.conventionalcommits.org) subject line.

## License

[MIT](LICENSE)
