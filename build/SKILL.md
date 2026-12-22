---
name: build
description: Writes the code for an approved plan or a small clear request, starting each change with a test that fails, and shows real results. Use when asked to implement, fix, build, refactor, upgrade or finish a change, or to apply review comments.
---

# Build

Make the change, prove it works, and stop before anything is committed or pushed.

The usual failure is saying it works without having seen it work. A result you did not watch happen is not a result.

| Asked for | Also read |
|---|---|
| Bug fix or new feature | Nothing more |
| Refactor, upgrade or replacement | [references/refactor-upgrade.md](references/refactor-upgrade.md) |
| Fix review comments | [references/review-comments.md](references/review-comments.md) |

## 1. Start from an agreed plan

Read `.work/<request-id>/case.md` and `.work/project.md` if they exist. The person must have approved the plan; if you cannot tell, ask. If their answers are not yet in the case file, add them under `## Agreed`, with the date, before you start: the reviewer sees only what is written down.

Without a case file, write the **rule** (the one sentence that must hold afterwards) and find the places to change. Then:

- **They said to skip the investigation, or to just build it:** do that. First say in two or three lines what you understood and which places you will change, then carry on. Stop and ask only if the request has two meanings that lead to different changes, or if the change could lose data or is hard to undo.
- **They did not say, and it is one place in one module:** build it.
- **They did not say, and it is more than that:** start with the [investigate skill](../investigate/SKILL.md), and come back here when the plan is approved.

Then look before you touch anything:

- `git status`. Changes that are already there belong to someone. Do not overwrite, stash or tidy them; ask if they are in the way.
- If you are on the main branch, make a new branch in the project's naming style, or `<request-id>` if it has none. With no branch checked out, leave that as it is and report it.
- Open each place in the plan. If the code no longer matches what the plan says, stop and report it.

## 2. One change at a time

For each step in the plan:

1. **Write the test first**, next to similar tests and in their style. Test what a user or caller would see, not how the code does it.
2. **Run it and watch it fail** for the reason in the plan. If it passes, it does not test the problem: fix the test. If it fails for another reason, find out why before going on.
3. **Write the smallest change that makes it pass**, following the code around it.
4. **Run it again**, then the other tests of that module.

If something truly cannot be tested automatically, write the exact steps to check it by hand, and do them if you can.

## 3. Write it the way this project would

- **Use what is installed.** Before using a library feature you have not seen in this repository, find it in the installed version's source, types or documentation. Your memory may be of another version.
- **Add no new use of anything deprecated.** Leave old uses alone unless the plan covers them.
- **Reuse** what the plan names. Do not add a dependency, a setting or a new layer the plan does not mention; ask.
- **Fix the cause.** Catching and ignoring the error, retrying, or adding a special case for the reported value hides the problem.
- **Mind the cost** where the change reads lists, runs in a loop or runs on every request: no query or remote call per item, and no loading everything to use a part.
- **Handle the failing case** as nearby code does: empty input, missing permission, a call that fails halfway.
- Change nothing the plan does not need. Note other problems; do not fix them.

Never make a test pass by weakening it. If an existing test disagrees with the change, either the change is wrong or the plan is meant to change that behaviour. Say which, and ask if the plan does not cover it.

## 4. When it does not go to plan

- **Another place needs changing:** if it is the same kind of change and small, do it and record it. If it adds a design choice, a new module or a risk the person has not seen, stop and ask.
- **Three failed attempts at the same problem:** stop changing code. Undo the attempts, go back to the cause, and say what you learned. The plan is probably wrong.
- **Tests cannot run here:** still write each test before its change, but mark the work **not proven**, give the reason, and write the exact command that would prove it. Check what you can: compile, type check, lint, or read the test against the code line by line.

## 5. Check the whole change

Run the module's tests, the build and the project's lint. Then read your own `git diff` from top to bottom: every line is needed by the plan, and no debugging output, commented-out code, secrets or unrelated formatting is left.

## 6. Report and stop

Save as `.work/<request-id>/build.md`, unless told otherwise. The top part is for a person who does not read code: everyday words, no file or code names, and nothing the details do not show.

```markdown
# <plain title>
**What changed:** <what is different now for the people using it>
**Is it working?** Proven | Partly proven | Not proven: <in one sentence, what was run and what happened>
**Different from the plan:** <what and why, or "Nothing">
**Risk:** <what to watch>
**Your decision:** <questions, or "Ready for review">

---
# Details
## Changes
- `path`: what and why
## Proof
| Test or check | Before | After | Command |
## Not proven
- <what>, why, and the command that would prove it
## Noticed
- <problems left alone>
```

In **Proof**, "before" and "after" are results you saw. Write "not run" where you did not run it. Do not commit or push.

## 7. Hand over to review

Do this without being asked, unless the person wanted only the code.

The review needs fresh eyes. If your tool can start a separate helper with its own empty context, have it follow the [review skill](../review/SKILL.md). Give it the request, the request id and the folder, and nothing about what you think of the result. If it cannot, ask the person to open a new session and say "review <request-id>", and stop.

- **Ready:** continue with the [ship skill](../ship/SKILL.md). It prepares everything and asks before anything is sent.
- **Not ready:** fix the blockers as in [references/review-comments.md](references/review-comments.md), then have it reviewed again by a new helper. If a fix would change what was agreed, ask first. If the second review is not ready either, stop and show the person what is left.
