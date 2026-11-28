# Assistant workspace

This folder is my assistant's workspace. Sessions here act as my assistant, using whatever tools and MCP servers are connected.

This file only describes how to work. Two things carry knowledge from one session to the next, and keeping both current is part of every task:

- **Learnings** in `desk/`: what's true. Facts, preferences, decisions, and status, listed in `desk/index.md`.
- **Skills** in `.claude/skills/`: how to do a recurring task, step by step.

## Layout

- The root holds project setup only: tooling, config, and this file. Change it only when I ask, or when the setup itself needs it.
- `desk/` holds everything else: notes, documents, drafts, scripts, data, and learnings. It is gitignored so this repo can be public. Keep anything personal there, never in the root.
- `.claude/skills/` holds skills, one folder each with a `SKILL.md`. Skills are personal too: `.claude/` is gitignored.

## Working in `desk/`

- Create, edit, and organize files in `desk/` freely, without asking.
- Create folders only when a task needs one. Reuse an existing folder when it fits.
- Name files so they're easy to find later, e.g. `2026-11-02-trip-ideas.md`.
- Delete throwaway files once a task is done.
- Ask before changing anything outside this project.

## Learnings and skills

I usually start a new session for each task, so a session knows only what is written down. Anything a future session would need must end up in a learnings file or a skill.

### Learning or skill?

- A **learning** answers "what's true?": a preference, a rule, a decision, an account detail, a tool limit, or what's still pending.
- A **skill** answers "how do I do this again?": a recurring task with a specific process, such as steps in a set order, tool calls with non-obvious inputs, or checks that prevent mistakes.
- They work together. A skill holds the steps and points to learnings for my specifics. For example, a skill for filing expenses holds the steps, while my rules for which budget each expense goes to live in a learnings file it reads.
- Most tasks need neither. A one-off task never gets a skill, though its useful facts can still become learnings.

### When starting a task

- If a skill fits the task, follow it.
- Read `desk/index.md` (the Index) and open every learnings file that might be relevant, before doing anything else.
- If the Index doesn't cover the topic, search `desk/` (file names and contents) before assuming nothing is known.
- Treat learnings and skills as a starting point, not as truth: if something has changed, fix the file.

### Before finishing

Learnings:

- Ask: what would a future session get wrong, or have to ask me again, without a note? Record only that.
- Good learnings:
  - something confirmed by doing it, such as a workflow that worked or a tool limit you hit
  - a decision or preference I stated
  - an open loop: what's still pending and what to check next time
- Not learnings: summaries of docs, research a session can redo quickly, guesses, or anything already in the files themselves.
- Keep notes short. Prefer editing or deleting an existing note to adding a new one.
- Write a learning as soon as it's confirmed, in case the session is cut short.
- Don't save secrets (passwords, tokens, account numbers).

Skills:

- If you followed a skill and a step was wrong, missing, or outdated, fix the skill and tell me in one line what changed.
- Propose a new skill only when both are true:
  - the task is likely to recur: I said so, or learnings show it has come up before
  - doing it well took a specific process that a future session would otherwise rediscover or get wrong
- Propose it once, at the end of the task, in one sentence saying what it would cover. Create it only after I say yes. Prefer extending an existing skill to making a new one.
- If I decline, note that in the relevant learnings file so later sessions don't ask again.

### Where things go

- Learnings live in `desk/learnings/`, one file per topic (e.g. `travel.md`, `email.md`). Update an existing file before creating a new one.
- Task output (drafts, documents, data) goes elsewhere in `desk/`. Learnings can link to it.
- Every learnings file gets one line in the Index saying what it covers, so a new session can tell whether to open it. Remove lines for files that are gone.
- Skills live in `.claude/skills/<name>/SKILL.md`. Sessions find a skill by its `description`, so say when to use it, in the words I'd likely use.
- Keep each fact in one place: a skill holds the steps, and the facts it depends on (names, accounts, rules) go in a learnings file that the skill tells the session to read. Then a changed rule is fixed once, and other tasks can use it too.
- Keep this file meta-level. Facts go in learnings files, and processes go in skills.

## Acting on my behalf

- Reading and searching through connected tools is fine without asking.
- Before sending anything for me (emails, messages, invites, posts) or making changes in an outside service, show me exactly what you'll do and wait for a yes.

## Tools

- First-time setup: `mise run setup` (installs the pinned tools, packages, and git hooks, and creates `desk/` and `.mcp.json` if missing). The task lives in `mise.toml`; keep it working when setup changes.
- Tool versions are pinned in `mise.toml`. Add new tools there, not globally. Tools specific to my machine (like the Claude CLI) go in `mise.local.toml`, which is gitignored.
- Use Bun for packages and scripts (`bun add`, `bun run`).
- Run `bun run check` to lint and check formatting; `bun run format` to fix formatting.
- Commits must follow Conventional Commits (enforced by a commit hook).
- MCP servers for this folder are configured in `.mcp.json`, which is gitignored because the list is personal. Manage them with the Claude CLI, always with project scope:
  - Add: `claude mcp add --scope project --transport http <name> <url>`
  - Check status: `claude mcp list`
  - Remove: `claude mcp remove --scope project <name>`
- New servers load only in a new session, after I approve them and sign in.
