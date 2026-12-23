---
name: trustme-review
description: Checks whether a change or plan does everything it is meant to. Use when asked to review or check local changes, a commit, a branch, a pull request or a plan, or whether a fix is complete.
---

# Review

Decide whether the change does everything it is for. Do not edit the code; the review is the result.

The lines in the diff are usually right. What reviews miss is the place the diff never touched, and the claim that sounded right and was never run.

For a commit, branch, pull request or plan, read [references/sources.md](references/sources.md) first. For local changes use `git status` and `git diff HEAD`, and open new files. If you wrote the change in this conversation, or this conversation was copied to you, say so and suggest a review by a helper that starts with an empty context and gets only the request and where the change is.

## 1. List what the request covers, before you read the diff

Read the ticket or message, with its comments and linked items. Copy each sentence that demands something, **in its own words**. Do not sum them up in a rule of your own: the summary is where the wide word gets lost.

For each sentence, list from the code every place it covers. A general word ("any", "every", "always") or the name of a kind of thing covers all of that kind, not only the example. Search the whole project for the names involved: the option, the value, the call, the text shown. Include methods, templates, sibling operations, special kinds of the same data, and records saved before the change.

If nothing says what the change is for, work it out from the diff and say that it is your assumption.

If `.work/<id>/case.md` exists, open it only after your own list is done, then check what it has and you do not.

## 2. Hold the diff against the list

Write one line per place: **done**, **missing**, or **not affected because …**.

- "Done" and "not affected" are claims. Where a claim rests on "this goes through the same code" or "this should also work", run that case. If you cannot, write "not run".
- Open every place yourself. A list in the author's report or tests shows only what the author thought of.

Then read each changed line with the code around it: conditions, empty values, error paths, callers that relied on the old behaviour. Look for a swallowed error, a weakened test, a feature the installed version lacks or has deprecated, a query or remote call per item, a missing permission check, and files rewritten only by line endings.

Run the tests of the changed modules.

## 3. Judge

- **Blocker**: a sentence of the request is still not true somewhere, or something that worked is broken. It stays a blocker if the gap is old, is outside the diff, or the author has already mentioned it. Say how it happens with real inputs. If you cannot, it is not a blocker.
- **Minor**: everything else that has a consequence. Leave out matters of taste. A place on your list where the request is not met is never minor, however rare or "safe" it looks.
- **Question**: only when both answers would leave the request fulfilled.

Only the requester can narrow the request, or an entry under `## Agreed` in the case file. A colleague's note, a comment or the author's report is a claim to check, not a limit.

Before the verdict, reread the request once more, word by word, and ask of each noun: is there one of these I have not opened?

**Ready** means no blockers.

## 4. Write it

Start with a part for someone who does not read code, in everyday words and without file or code names: the verdict, what still goes wrong and for whom, what was run and what was not, and what they need to decide. Then the details: the list from step 2, blockers with `path:line` and how each one happens, minor points, questions, and what you did not check.

Save it as `.work/<id>/review.md` if that folder exists; it is never committed. Post nothing to a pull request or ticket until the person has seen the exact text and agreed. If the change is theirs and ready, offer to [trustme-ship](../trustme-ship/SKILL.md) it.
