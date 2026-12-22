# Agent skills

Stack-agnostic skills for coding agents working on large codebases. Each skill is a folder with a `SKILL.md`, plus optional `references/` and `scripts/`.

| Skill | What it does | Status |
|---|---|---|
| [investigate](investigate/SKILL.md) | Given a ticket or bug, finds where the change belongs and everything it affects, before any code is written | First version, tested |

## How `investigate` was tested

Real, already-fixed tickets from two large open-source codebases (Medusa and Liferay). Agents got the code as it was before each fix, with later history removed. Each agent's list of files to change was then compared with the files the real fix changed.

On four tickets not used while writing the skill (one run per ticket and model):

| Model | Complete without the skill | Complete with the skill |
|---|---|---|
| Opus | 2 of 4 | 4 of 4 |
| Sonnet | 3 of 4 | 3 of 4, with twice as many extra files |

Next: stop Sonnet from listing extra files, and require it to show how the bug happens before listing files.

## Use

Copy a skill folder into your agent's skills directory, for example `.claude/skills/investigate/`.
