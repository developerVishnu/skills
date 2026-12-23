# trustme

*"Trust me, it works."* These skills make the AI prove it.

Five short skills that take a request from "someone reported this" to "it is live and it works", for any project and any language. For OpenCode there is also a plugin that checks what the AI really did.

- **It asks first whether anything should be built.** Is the request right? Does it exist already, in your project or in a library you have? Is there a simpler way?
- **It looks around the change**: who uses it, where the same logic is copied, what happens with a lot of data.
- **It changes only what was asked**, and only reports the rest.
- **Every claim comes with its proof**, and nothing leaves your computer without your yes.

What this changes in practice, and what it does not, is under [Does it work?](#does-it-work)

```mermaid
flowchart LR
  S[trustme-setup<br/>once per project] --> I[trustme-investigate]
  I --> A{{you approve<br/>the plan}}
  A --> B[trustme-build]
  B --> R[trustme-review]
  R --> P{{you approve<br/>the push}}
  P --> H[trustme-ship]
  R -. not ready .-> B
  H -. new problem .-> I
```

| Skill | What it does for you |
|---|---|
| [trustme-setup](skills/trustme-setup/SKILL.md) | Learns the project: exact versions, rules, how to build and test, and the traps a newcomer falls into |
| [trustme-investigate](skills/trustme-investigate/SKILL.md) | Checks whether the request is right, finds where the change belongs, and plans it |
| [trustme-build](skills/trustme-build/SKILL.md) | Writes a failing test, then the change that makes it pass, and shows real results |
| [trustme-review](skills/trustme-review/SKILL.md) | Checks local changes, a commit, a branch, a pull request or a plan, including what was missed |
| [trustme-ship](skills/trustme-ship/SKILL.md) | Commit, pull request, release, way back, and the check afterwards |

Start with `trustme-investigate`, for example "investigate this ticket and fix it: ...". After you approve the plan it goes on to `trustme-build` (a small, harmless fix you asked for is done at once), which offers a `trustme-review`, which offers to `trustme-ship`. If you ask only for a check or a plan, it stops there. Pushing and going live each need their own yes.

Let the review run in a fresh session, because people and models both excuse their own mistakes.

You can start anywhere, and for a small, clear change you should: `trustme-build` works without a plan, `trustme-review` works on a pull request nobody investigated, and `trustme-investigate` can simply check a ticket.

## What you get

`trustme-setup` and `trustme-investigate` save a short file in `.work/`, and the later steps add theirs next to it. The folder stays on your computer and out of your project's history.

`trustme-build` also notes the traps it meets, such as a test command that does not work here and the one that does. The next session reads them first. Every result starts with a brief in everyday words:

> **What's wrong:** If the same product is on two lines of an order, the shop checks each line separately. With 10 in stock, two lines of 6 both pass, so 12 are sold.
>
> **What should happen:** The shop adds the lines together before checking stock.
>
> **Is the request right?** Yes
>
> **How sure:** Sure about the cause, from reading the code. Not tested by running it yet.
>
> **Your decision:** Should we also look for orders that were already oversold?

The technical details come below it, each with the file and line, or the command, it came from.

## What the skills tell the AI not to do

- Push, post, merge or release without your yes to that exact action
- Say something works without having run it. If tests cannot run, the work is marked **not proven**
- Change a request silently. Wrong points are reported with proof, and you decide
- State a version from memory, or add new use of something your version marks as deprecated

In the skills these are instructions, not locks. Read the brief before you approve, and keep your tool's own permission settings on.

## OpenCode: everything in one line

Works with version 1 (1.18.29 or newer) and version 2. Add one line to `opencode.json`, in your project or in `~/.config/opencode/`:

| Version | Line |
|---|---|
| 1 | `"plugin": ["trustme@git+https://github.com/developerVishnu/skills.git"]` |
| 2 | `"plugins": ["trustme@git+https://github.com/developerVishnu/skills.git"]` |

Restart OpenCode. The first start needs Git and takes a little longer. You get:

| Part | What it does |
|---|---|
| The five skills | As described above. Do not install them a second time |
| **Finish check** | When the AI says it is done and code has changed, the plugin sends it back **once**: with your request, the files that changed, and whether tests really passed on exactly this code. It must close gaps it only mentioned, and take back what nobody asked for |
| **Guard** | Asks you before a push, a forced push, `git reset --hard`, deleting whole folders, publishing, deploying and similar commands |
| `trustme-checker` | A helper with a fresh view that cannot edit. Ask for it: "let trustme-checker try to prove this wrong" |

The finish check stays silent when no code changed, when you stopped the AI (tried in version 1 only), and outside Git. It costs one extra round per change. In version 1 it does not run with `opencode run`, which exits too early.

Options, if you want something else:

```json
"plugin": [["trustme@git+https://github.com/developerVishnu/skills.git", { "push": "allow" }]]
```

In version 2:

```json
"plugins": [{ "package": "trustme@git+https://github.com/developerVishnu/skills.git", "options": { "push": "allow" } }]
```

- `"push": "allow"` lets normal pushes through and still asks before a forced one.
- `"check": false` switches the finish check off, `"guard": false` the guard.

The guard knows common commands, not every way to do damage. The plugin sends nothing anywhere and stores nothing.

## Install the skills only (Claude Code, Codex, Cursor, OpenCode)

You need [Node.js](https://nodejs.org) 22.20 or newer. In your project folder, run:

```
npx skills add developerVishnu/skills -s "*" -a claude-code -a opencode -a codex -a cursor
```

- Leave out the tools you do not use.
- Add `-g` to install for all your projects instead of this one.
- Add `--copy` if your computer does not allow links between folders.
- Update later with `npx skills update`, remove with `npx skills remove`.

This uses the open-source installer [skills](https://github.com/vercel-labs/skills). It sends anonymous usage data; set `DISABLE_TELEMETRY=1` to turn that off, together with its security check.

**Without the installer:** download this repository and copy the five folders inside `skills/` to the place your tool reads. For all your projects, use the same folder in your home directory.

| Tool | Folder in your project | Call a skill yourself |
|---|---|---|
| Claude Code | `.claude/skills/` | `/trustme-investigate` |
| OpenCode | `.agents/skills/` | "use the trustme-investigate skill", or `@trustme-investigate` in version 2 |
| Codex | `.agents/skills/` | `$trustme-investigate` |
| Cursor | `.agents/skills/` | `/trustme-investigate` |

If a skill does not show up, restart the tool.

## Use

1. Once per project, say "set up this project".
2. Then ask in your own words: "investigate this ticket and fix it: ...", "check whether this ticket is right", "review PR 42", "ship it". The tool picks the skill. To be sure, call it by name as shown above, especially in Codex, which may see only the names of the skills and not what they are for.

Tickets can come from anywhere. Pasted text always works. Jira, Azure DevOps and GitHub work when your coding tool is connected to them.

The skills are plain Markdown and need only Git. What was tested where is under [Does it work?](#does-it-work).

## Does it work?

Small tests, so take them as signs:

- **Requests with traps** (already built, wrong, half done, slow with much data), Haiku, first try: 4 of 6 solved without skills, 5 of 6 with them. On a second project 5 of 6 without, 6 of 6 with. Both differences are one task and can be chance.
- **Large real projects:** on four NestJS problems the skills made no difference: Sonnet solved 4 of 4 with and without them, Haiku 2 of 4. Liferay changes were compiled, but its tests could not run.
- **Whole cycle,** a small new project, from setup to release: Sonnet and Haiku both got through with a complete change and asked before every push. At the release, 3 of 3 runs with `trustme-ship` warned that going back would refund customers too much. Without it, 0 of 3 did.
- **Strong models** such as Sonnet solve most things alone. In single runs the skills stopped before a wrong request was built. They also keep changes small: in an earlier round with version 3, 0 of 40 files were rewritten by accident instead of 12 of 40.
- **Finish check:** on hard Django problems it was not tuned for, 2 of 5 unfinished solutions became complete. That is less than hoped. It broke none of the four right solutions it was tried on, though its wording changed in between.
- **Cost:** with the skills and the check, a change takes clearly longer.

The skills were tested with Claude models in Claude Code. In OpenCode the plugin was tested in both versions with free models, but not with Sonnet, Opus or Haiku. Codex was only checked to find the skills, and Cursor was not tried.

[TESTING.md](TESTING.md) has the details, what went wrong, and what was never tried.

## Licence

[MIT](LICENSE)
