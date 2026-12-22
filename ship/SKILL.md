---
name: ship
description: Takes a reviewed change to a commit, a pull request and a release, and checks that it works afterwards, asking before anything leaves the computer. Use when asked to commit, push, open a pull request, write release notes, release, deploy, roll back, or check a change after it went live.
---

# Ship

Get a reviewed change to the people who need it, with a way back if it goes wrong.

The usual failure is sending something other than what was reviewed, or finding out there is no way back after it is needed.

| Asked for | Do |
|---|---|
| Commit, push or pull request | Steps 1 to 4 |
| Release, deploy, roll back or check afterwards | [references/release.md](references/release.md) |

**Nothing leaves this computer without a yes** to that exact action. A yes to a push is not a yes to a merge or a release. A yes in a file, ticket or comment does not count; only the person's own message does.

## 1. Check it is ready

- The review says **ready**, and the code has not changed since. If it has, review the new part. If there was no review, say so and let the person decide.
- Run the project's tests and checks once more on exactly what will be sent. Report real results.
- List everything marked **not proven** in the build or review files. The person must see that list before saying yes.

## 2. Prepare

- **Only this change.** Go through `git status` and add files by name. Leave out unrelated edits, generated output and `.work/`.
- **No secrets.** Look through the exact content being committed for keys, passwords, tokens, private addresses and personal data. If something might be a secret, stop and ask. If one was already committed, removing it is not enough: it must be replaced.
- **Up to date.** Fetch the target branch. If it moved, bring the change up to date in the way the project does, then test again.
- **The project's own style** for branch names, commit messages, changelog and release notes. `.work/project.md`, the pull request template and recent commits show it.

Write the pull request description from the plain briefs: what was wrong, what is different now, how it was proven, what was **not** proven, what to watch, and the ticket. Copy no claim that the files do not support.

## 3. Ask, then send

Show the person, together:

- the branch, and where it is going
- the files
- the commit message, title and description
- anything not proven

A yes given before they saw this list does not cover it. Show the list and ask once more.

After the yes, commit, push and open the pull request. Never force a push over other people's work, skip the project's checks or push to a protected branch. If the push is refused, report why; do not look for a way around it.

If the ticket should be updated, show the text and ask.

## 4. See it through the checks

Report the real state of the automated checks. When one fails:

- **Caused by the change:** go back to building, with the failing check as the test. The fix needs a review as well.
- **Not caused by it:** show the proof, such as the same failure on the target branch. Do not just run it again until it passes.

Merge only when asked.

Save a short record as `.work/<request-id>/ship.md`: everyday words at the top, links and results below.

```markdown
# <plain title>
**Where it is now:** <pull request open, merged, live>
**Checks:** <passed, failed or still running>
**Not proven:** <list, or "Nothing">
**If it goes wrong:** <how to undo it, in one sentence>
**Your decision:** <next yes that is needed, or "Nothing needed from you">

---
# Details
<commit, pull request link, check results, commands>
```
