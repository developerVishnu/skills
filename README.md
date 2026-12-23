# trustme

*"Trust me, it works."* These skills make the AI prove it.

Five skills that take a request from "someone reported this" to "it is live and it works", for any project and any language. They work with Claude Code, OpenCode, Codex and Cursor.

They give the work a fixed shape: the request is checked before it is built, every claim comes with its proof, and nothing leaves your computer without your yes.

**Do they make the AI solve more problems?** In our tests, no: about as many as without them. What they measurably did was keep changes clean. See [Does it work?](#does-it-work)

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

Start with `trustme-investigate`, for example "investigate this ticket and fix it: ...". After you approve the plan it goes on to `trustme-build`, which offers a `trustme-review`, which offers to `trustme-ship`. If you ask only for a check or a plan, it stops there. Pushing and going live each need their own yes.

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

These are instructions, not locks. Read the brief before you approve, and keep your tool's own permission settings on.

## Install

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

The skills are plain Markdown and need only Git. **All quality tests so far ran in Claude Code.** OpenCode and Codex were only checked to find all five skills after installation. Cursor was not tried: its documentation names the folder used here. How well the skills work in these three is not known yet.

## Does it work?

Measured on real, already solved Django problems, with the project's own hidden tests as the judge:

| Problems not used while writing the skills | Without skills | With `trustme-build` |
|---|---|---|
| Solved | 35 of 40 | 36 of 40 |
| Whole files rewritten by accident | 12 of 40 | 0 of 40 |
| Time per problem | | about 1.5 to 2 times as long |

On four Liferay problems, a much larger project, Sonnet covered 13 of 14 places with the skills and 12 of 14 without, and avoided one serious mistake. Those changes were only read, not run, so this is a first sign.

So use them if you want readable changes, briefs in everyday words, proof for each claim and a fixed point for your yes. Do not use them expecting a cheaper model to solve problems it could not solve before.

The skills were shortened and changed in a few places after these numbers were taken. A small comparison of old and new found no harm, and that the trap notes save a later session some time.

[TESTING.md](TESTING.md) has the details, what went wrong, and what was never tried.

## Licence

[MIT](LICENSE)
