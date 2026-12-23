---
name: trustme-build
description: Writes and proves a code change. Use when asked to implement, fix, add, refactor, upgrade or migrate something, to carry out an approved plan, or to apply review comments.
---

# Build

Read `.work/project.md` and `.work/<id>/case.md` if they exist. For a refactor, upgrade or migration also read [refactor-upgrade.md](references/refactor-upgrade.md); for review comments, [review-comments.md](references/review-comments.md).

## 1. Should this be built?

- **Is the request right?** Compare it with what the code, its comments, tests and history say was intended. Causes and solutions it names are guesses.
- **Is it there already?** Look in this order: this project, including features that are switched off and unfinished branches (`git branch -a`); the framework and libraries in their installed version, by opening their source or docs; a setting or small extension. Only then something new.

If something existing gives what was asked, use it, switch it on or finish it, and say so. If the request is wrong, or the better way gives a different result, stop before you edit. Start your reply with **🚩 Red flag**: what you found, the proof, your suggestion, and what they need to decide. Without proof there is no flag. Otherwise go on without asking.

## 2. Write a checklist

- If there is a case file, first add what the person agreed to or decided under `## Agreed`. The next session knows only what is written there.
- One line for every demand, in the request's own words. The example it gives is only one of the cases.
- "Any", "every", "never" and "the same as" cover every case the code knows: list them by searching, one line each.
- **Look around the change**: who calls or reads it, copies of the same logic, and what later steps do with the result.

## 3. Change it

- `git status` first. Edits that are already there belong to someone. On the main branch, make a new branch.
- Fix the cause where all cases meet. Change only what a line of the checklist needs; report other problems, do not fix them.
- Think of the real amount of data: no query or remote call per item, and nothing that breaks with many items.
- Take what exists in the installed version and is not deprecated. Write it the way nearby code does.

## 4. Prove it

- A test for each line that fails on the old code, with the expected result taken from the request.
- If your tests use made-up values, also use it once the way the user will and look at the result.
- Run the tests of everything you touched. Never weaken a test. What could not run is **not proven**: give the command.
- Test only with data and services that the project's tests or you started. A database, queue or server that was already running belongs to someone: ask first.
- A doubt you can test here, such as a large amount of data, is not a note either: test it.
- Read your own `git diff`. Take back every line that no demand needs, changed line endings and formatting too.
- Go through the checklist once more. A gap that a line covers is work, not a question. If there are several ways to close it, take the smallest and say which.

## 5. Report

First two or three everyday sentences: what works now, whether it is proven, what they need to decide. Then each line with its proof, the files, and problems you noticed. If the project cost you a wrong attempt, such as a command that does not work here, add it with the one that does under `## Traps` in `.work/project.md`, and keep `.work/` out of Git with `.git/info/exclude`.

Commit or push only when asked. For anything larger, offer a [review](../trustme-review/SKILL.md) by a helper that has not seen this conversation.
