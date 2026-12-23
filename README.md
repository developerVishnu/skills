# Agent skills

Five skills that take a request from "someone reported this" to "it is live and it works", for any project and any language.

They give the work a fixed shape: the request is checked before it is built, every claim comes with its proof, and nothing leaves your computer without your yes.

**Do they make the AI solve more problems?** In our tests, no: about as many as without them. What they measurably did was keep changes clean. See [Does it work?](#does-it-work)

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

Start with `investigate`, for example "investigate this ticket and fix it: ...". After you approve the plan it goes on to `build`, which offers a `review`, which offers to `ship`. If you ask only for a check or a plan, it stops there. Pushing and going live each need their own yes.

Let the review run in a fresh session, because people and models both excuse their own mistakes.

You can start anywhere, and for a small, clear change you should: `build` works without a plan, `review` works on a pull request nobody investigated, and `investigate` can simply check a ticket.

## What you get

`setup` and `investigate` save a short file in `.work/`, and the later steps add theirs next to it. The folder stays on your computer and out of your project's history. Every result starts with a brief in everyday words:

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

## Use

1. Copy the skill folders into the place your coding tool reads skills from. For Claude Code that is `.claude/skills/` in your project.
2. Once per project, say "set up this project".
3. Then ask in your own words: "fix this ticket: ...", "check whether this ticket is right", "review PR 42", "ship it".

The folder names are common words. If your tool already has a command with the same name, such as `review`, ask for the skill by its path or rename the folder and the `name` line in its `SKILL.md`.

Tickets can come from anywhere. Pasted text always works. Jira, Azure DevOps and GitHub work when your coding tool is connected to them.

The skills are plain Markdown and need only Git. So far they have been tried in Claude Code only; other tools that read `SKILL.md` files may work, but that is not checked yet.

## Does it work?

Measured on real, already solved Django problems, with the project's own hidden tests as the judge:

| Problems not used while writing the skills | Without skills | With `build` |
|---|---|---|
| Solved | 35 of 40 | 36 of 40 |
| Whole files rewritten by accident | 12 of 40 | 0 of 40 |
| Time per problem | | about 1.5 to 2 times as long |

So use them if you want readable changes, briefs in everyday words, proof for each claim and a fixed point for your yes. Do not use them expecting a cheaper model to solve problems it could not solve before.

[TESTING.md](TESTING.md) has the details, what went wrong, and what was never tried.
