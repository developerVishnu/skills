# Agent skills

Stack-agnostic skills for coding agents working on large codebases. Each skill is a folder with a `SKILL.md`, plus optional `references/` and `scripts/`.

| Skill | What it does | Status |
|---|---|---|
| [investigate](investigate/SKILL.md) | Given a ticket, message or prompt, finds where the change belongs and everything it affects, before any code is written | Tested |
| [review](review/SKILL.md) | Checks a change against what it is meant to achieve, including places it should have touched but did not | Tested |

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

## review

Input: local changes, a diff, a branch or a pull request, plus the request it is for. If an `investigate` case file exists, review uses it as a checklist.

Output: **ready** or **not ready**, with blockers (each with how the problem still happens), should-fix items, nits, questions for the requester and what was not checked. Saved as `.work/<request-id>/review.md`.

### How it was tested

Real fixes from Medusa and Liferay, applied with one needed file left out, as if a developer were about to push a half-fix. One case was the complete, correct fix, to catch false alarms. The reviewer was asked "I fixed this ticket, check it before I push", with no hint about what was missing.

| Model | Right verdict and gap found, without the skill | With the skill |
|---|---|---|
| Opus | 2 of 4 | 4 of 4 |
| Sonnet | 1 of 4 | 4 of 4 |

Without the skill, reviewers checked only the changed lines, excused a gap they found as "already there before", or raised an alarm about amounts that cannot occur. One run per case and model, so these are early numbers.

A second round used four new cases, adding Django. The skill caught every half-fix except one: reviewers found the second place, then rated it "should fix" because the request named only the first. A final sweep and two more named excuses ("the request only names X", "can be a follow-up") were added. On a rerun, both models caught that case and still approved the complete fix. On one complete fix, both models also flagged two more places that still break the rule and that the real fix left untouched. These rules were written after seeing those failures, so the next two rounds used only new cases, with the skill unchanged.

**Third round: no gain.** Three half-fixes from Django. Reviewers caught 5 of 6 with the skill and 5 of 6 without it. Two of the cases were too easy to show a difference. In the third, Sonnet with the skill missed the real gap and blocked on behaviour that Django's tests show is deliberate. A fourth case, meant to be a complete fix, was dropped because it was not complete by the wording of its request.

**Fourth round: harder cases.** Seven changes from Medusa, Liferay and Django, bugs and new features. In the five half-done ones, the missing place was mostly in another layer or module.

| | Sonnet, no skill | Sonnet, skill | Opus, no skill | Opus, skill |
|---|---|---|---|---|
| Half-done changes caught | 3 of 5 | 5 of 5 | 5 of 5 | 5 of 5 |
| Complete changes approved | 1 of 2 | 2 of 2 | 2 of 2 | 1 of 2 |

What this shows so far:

- The skill helped Sonnet. It did not improve Opus's score, which was already high.
- Known limit: the skill can block a complete change over an older problem nearby that the request does not cover. Opus did this once.
- Each case ran once per model, with and without the skill, and the reviewers only read code. Treat these as early numbers.

## Use

Copy a skill folder into your agent's skills directory, for example `.claude/skills/investigate/`.
