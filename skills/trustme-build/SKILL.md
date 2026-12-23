---
name: trustme-build
description: Writes and proves a code change. Use when asked to implement, fix, add, refactor or upgrade something, to carry out an approved plan, or to apply review comments.
---

# Build

Changes usually fail in one of two ways: the reported case works but another case the request also covers does not, or the new tests pass while the real thing does not work. Work from a checklist to prevent both.

If `.work/<id>/case.md` or `.work/project.md` exists, read it first. For a refactor or upgrade, also read [references/refactor-upgrade.md](references/refactor-upgrade.md); for review comments, [references/review-comments.md](references/review-comments.md).

## 1. Turn the request into a checklist

Write it in your reply before you edit anything.

- **One line for every demand**, in the request's own words. The reported example is only one of the lines.
- **Take wide words literally.** "Any", "every", "never", "always" and "the same as" each need the full list of cases they cover. Get that list from the code, not from memory: every kind, operation and entry point that the code handles for the normal case, and every other place that has the same faulty line or makes the same call. Search for it. One line per case.
- **When the request says what the result should match or where it should go**, find that exact mechanism in the code and use it. Something similar is not the same.
- **Treat causes and solutions suggested in the request as guesses.** Check each in the code. If one is wrong, do not follow it; say why.

Ask before you start only if two readings lead to different changes, or if data could be lost. If nobody can answer, choose, and say what you chose.

## 2. Make the change

- `git status` first. Changes that are already there belong to someone: leave them alone. On the main branch, make a new branch.
- Fix the cause in the place all the cases share, not once per symptom. Do not swallow the error or special-case the reported value.
- The best change is the smallest one that meets every line. Before you write a helper, search the project for one that already does the job, and use it. Write the rest the way nearby code does. Check in the installed version that what you use exists and is not deprecated. No query or remote call per item in a loop.

## 3. Prove every line

- Write a test for each line and see it fail on the old code. A test that passes on the old code proves nothing.
- Take the expected result from the request, not from what your code returns.
- "The same rule applies here" is a guess until a test of that case has run.
- **Use it once the way the user will** whenever your tests hand the code values you made up, or skip a part the user goes through: run the real page, command or call in a small throwaway project, with what the running system really passes in. Look at what comes out and put it in your report. Tests that already go the user's whole way are enough.
- While you work, run only the tests your last edit can affect. At the end, run the tests of every module you touched, once. Repeat a run only after a change. Never weaken a test to make it pass.

If something cannot be run here, or you skipped it, write **not proven** and the command that would prove it.

## 4. Before you say it is done

Go through the checklist again. Each line is proven, or it is not done.

**A gap you know about is work, not a note.** If you are about to write "not covered", "out of scope" or "left as it is" about something a line covers, go back and fix it. Leave it only if it needs a decision from the person, and then ask. Problems the request does not cover are the ones you only mention.

Read your `git diff`: only lines the change needs, with no debug code and no files rewritten by changed line endings.

**Write down the traps you met**, so the next session does not pay for them again: a command that does not work here and the one that does, a second file that must change too, a test that already failed before your change. One line each under `## Traps` in `.work/project.md`: what goes wrong, and what works. Only what you saw happen, no general advice. If the file is new, add `.work/` to the file printed by `git rev-parse --git-path info/exclude`.

## 5. Report

Start with two or three sentences for someone who does not read code: what works now, whether it is proven, and what they need to decide. Then the checklist with the proof for each line, the files changed, and the traps you wrote down, or "no traps met". Save it as `.work/<id>/build.md` if that folder exists.

Do not commit or push unless asked. For anything larger than a small fix, offer a [trustme-review](../trustme-review/SKILL.md) by a fresh helper. Start it with an empty context, not a copy of this conversation, and give it only the request and where the change is.
