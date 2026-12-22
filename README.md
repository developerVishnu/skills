# Agent skills

Five skills that take a request from "someone reported this" to "it is live and it works", for any project and any language.

They are made for large codebases, where the hard part is not writing the change. It is finding every place it belongs, and knowing that it works.

```mermaid
flowchart LR
  S[setup<br/>once per project] --> I[investigate]
  I --> A{{you approve<br/>the plan}}
  A --> B[build]
  B --> R[review]
  R --> P{{you approve<br/>the push}}
  P --> H[ship]
  R -. not ready .-> B
  H -. new problem .-> I
```

| Skill | What it does for you |
|---|---|
| [setup](setup/SKILL.md) | Learns the project: exact versions, structure, rules, how to build and test |
| [investigate](investigate/SKILL.md) | Checks whether the request is right, finds where the change belongs, and plans it |
| [build](build/SKILL.md) | Writes a failing test, then the change that makes it pass, and shows real results |
| [review](review/SKILL.md) | Checks local changes, a commit, a branch, a pull request or a plan, including what was missed |
| [ship](ship/SKILL.md) | Commit, pull request, release, way back, and the check afterwards |

You ask once, for example "fix this ticket: ...", and say yes twice: to the plan, and to the push. The steps in between follow each other by themselves. If you ask only for a check or a plan, it stops there. Going live always needs its own yes.

The review runs in a fresh session, because people and models both excuse their own mistakes. If your tool cannot start one by itself, you are asked to open it.

You can also start anywhere. `review` works on a pull request nobody investigated, and `investigate` can simply check a ticket.

## What you get

Each step leaves a short file in `.work/`, which stays on your computer and out of your project's history. Each file starts with a brief in everyday words:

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

## What the skills will not do

- Push, post, merge or release without your yes to that exact action
- Say something works without having run it. If tests cannot run, the work is marked **not proven**
- Change a request silently. Wrong points are reported with proof, and you decide
- State a version from memory, or add new use of something your version marks as deprecated

This lowers the chance of made-up answers. It does not remove it, so read the brief before you approve.

## Use

1. Copy the skill folders into the place your coding tool reads skills from. For Claude Code that is `.claude/skills/` in your project.
2. Once per project, say "set up this project".
3. Then ask in your own words: "fix this ticket: ...", "check whether this ticket is right", "review PR 42", "ship it".

The folder names are common words. If your tool already has a command with the same name, such as `review`, ask for the skill by its path or rename the folder and the `name` line in its `SKILL.md`.

Tickets can come from anywhere. Pasted text always works. Jira, Azure DevOps and GitHub work when your coding tool is connected to them.

The skills are plain Markdown and need only Git. So far they have been tried in Claude Code only; other tools that read `SKILL.md` files may work, but that is not checked yet.

## Does it work?

See [TESTING.md](TESTING.md) for what was measured, what went wrong and what is not known yet.
