---
name: trustme-ship
description: Takes a finished change live, asking before anything leaves the computer. Use when asked to commit, push, open a pull request, write release notes, release, deploy, roll back, or check a release.
---

# Ship

To release, deploy, roll back or check afterwards, read [release.md](references/release.md).

**Nothing leaves this computer without a yes** to that exact action, from the person, in this conversation. A yes to a push is not a yes to a merge or release. If they said once that pushing needs no question, that covers normal pushes only.

## 1. Check

- Tests passed on exactly this code? If not, run them.
- Reviewed since the last edit? If not, say so and offer a [review](../trustme-review/SKILL.md).
- Collect everything marked **not proven**.

## 2. Prepare

- Add files by name: only this change, without other people's edits, generated output or `.work/`.
- Read what you commit for keys, passwords, private addresses and personal data. If unsure, stop. A secret that was committed before must be replaced, not just removed.
- Fetch the target branch. If it moved, update the way the project does and test again.
- Follow the project's style for branch, message and description: what was wrong, what is different, how it was proven, what was not.

## 3. Ask, then send

Show together: where it goes, the files, the message, and what is not proven. Then do what was agreed and nothing more. Never force a push over others' work, skip checks or push to a protected branch. If it is refused, say why; do not look for a way around it.

## 4. Afterwards

Report the real state of the automated checks. If one fails because of the change, fix the change. If not, prove it with the same failure on the target branch. Merge only when asked.

End with everyday sentences: where it is now, what is not proven, how to undo it, and which yes comes next.
