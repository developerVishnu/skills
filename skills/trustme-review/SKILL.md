---
name: trustme-review
description: Checks whether a change or plan does everything it is meant to. Use when asked to review or check local changes, a commit, a branch, a pull request or a plan, or whether a fix is complete.
---

# Review

Do not edit the code. The changed lines are usually right; what reviews miss is the place that was never touched and the claim that was never run.

For a commit, branch, pull request or plan read [sources.md](references/sources.md) first. For local changes use `git status` and `git diff HEAD`, and open new files. If you wrote the change in this conversation, say so and suggest a helper that gets only the request and where the change is.

## 1. List what it must do, before you read the diff

Copy each sentence that demands something, in its own words. For each one, search the whole project for every place it covers: "any" and "every" mean all of that kind, including special kinds and records saved before the change. Open `.work/<id>/case.md` only after that. If nothing says what the change is for, say what you assumed.

## 2. Compare

- One line per place: **done**, **missing** or **not affected because …**. "This should also work" is a claim: run it, or write "not run".
- Read each changed line with the code around it: errors, empty values, permissions, callers, a query or remote call per item, large amounts of data, weakened tests.
- **Too much?** Changes no demand needs, and new code for something the project, framework or a library already has.
- Run the tests of the changed parts.

## 3. Judge

- **Blocker**: a demand is not met somewhere, or something that worked is broken. Say how it happens with real inputs; if you cannot, it is not a blocker. It stays one if the gap is old, outside the diff or already admitted.
- **Minor**: everything else that has a consequence. No matters of taste.
- **Question**: both answers would meet the request.

Only the person who asked can make the request smaller, or an entry under `## Agreed`. Before the verdict, read the request once more, word by word.

## 4. Write it

First for someone who does not read code: **ready** or **not ready**, what still goes wrong and for whom, what was run, what they need to decide. Then the list, blockers with `path:line`, minor points, and what you did not check. Save it as `.work/<id>/review.md` if that folder exists. Post nothing until they have seen the exact text and agreed.
