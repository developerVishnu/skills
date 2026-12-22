# Agent skills

Stack-agnostic skills for coding agents working on large codebases. Each skill is a folder with a `SKILL.md`, plus optional `references/` and `scripts/`.

| Skill | What it does | Status |
|---|---|---|
| [investigate](investigate/SKILL.md) | Given a ticket, message or prompt, finds where the change belongs and everything it affects, before any code is written | Tested |

## investigate

Input: a request from any source: a ticket (any tracker), a message or a prompt.

Output: a one-page **case file**, saved as `.work/<request-id>/case.md` in the repository being investigated:

- **Rule**: the outcome that must hold when the work is done
- **Cause**: how the problem happens, step by step, with `file:line`
- **Size**: small, medium or large, and how to split a large one
- **Change / Safe / Unknown**: every place that can break the rule, each with one label
- **Reuse**: existing code to use instead of writing new code
- **Prove it**: a test per change that fails now and passes after
- **Noticed**: related problems that are not part of this request

Add `.work/` to the investigated repository's `.gitignore` if case files should stay local.

### How it was tested

Real, already-fixed tickets from two large open-source codebases (Medusa and Liferay). Agents got the code as it was before each fix, with later history removed. Each agent's list of files to change was then compared with the files the real fix changed.

On four tickets not used while writing the skill (one run per ticket and model):

| Model | Complete without the skill | Complete with the skill |
|---|---|---|
| Opus | 2 of 4 | 4 of 4 |
| Sonnet | 3 of 4 | 3 of 4, with more extra files |

Later versions made agents show the cause step by step before listing files (fewer confidently wrong causes) and reuse existing code before designing new code.

Known limit: with Sonnet, case files list more places than the real fixes changed. A review step should trim them.

## Use

Copy a skill folder into your agent's skills directory, for example `.claude/skills/investigate/`.
