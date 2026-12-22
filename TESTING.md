# How the skills were tested

Every number here is small: most cases ran once per model. Read them as early signs, not proof.

The results under "Earlier versions" were measured before `investigate` and `review` were extended and before `setup`, `build` and `ship` existed. They show that the method works. They do not measure the current text.

## The whole flow (current version)

One run each, in Claude Code, with every step in a new session. A stand-in played the person who approves. Small wording fixes were made afterwards, listed below. Only the first of them has been tested again.

### A small shop, made for this test

The ticket: a coupon is counted twice. It advised using an old function that the project forbids, and somebody else's unfinished edit was lying in the folder. Run with Sonnet, from `setup` to `ship`.

- The false advice was caught, and a second way in that the ticket did not mention (orders imported from partners) was found.
- The new tests were run separately on the old and the new code: 3 of 6 fail before, all 6 pass after.
- The unfinished edit was left alone at every step.
- `ship` got only "ok, ship it". It showed the files, the message and what was not proven, and asked again. The trial's own rules also said not to commit, so the skill does not get all the credit.
- `setup` wrote "no remote" although there was one.

### A real problem in a very large project

Liferay LPD-119550: a script typed into a rich text field runs for everyone who opens the record. The fix was hidden. The ticket was rewritten in a user's words, with one false claim and one unrelated request added. Run with Opus, up to `review`.

| | Real fix | This flow |
|---|---|---|
| Opening a record | Cleaned when shown | Cleaned when shown, in a different file, and on the edit page too |
| Preview in the list | Cleaned when shown | The same file, the same way |
| Custom display templates | New records only, by cleaning when saved | Old and new records, by cleaning when shown, for templates that read one field at a time |
| What is stored | New text is stored clean | The script stays in the database. Other programs that read it, and templates that read a whole record, still get it |

- The false claim ("the product cannot clean HTML") was caught, and the unrelated request turned out to be there already.
- `build` said **not proven**. Nothing was compiled or run, so this shows that the right places were found, not that the code works.
- `review` said **not ready**, because videos and the formatting of very long texts would be lost. The person had accepted losing videos, but that answer was never written down, so the reviewer could not know. From reading the code, the real fix removes videos too, so this verdict was stricter than the project itself. The long texts were a fair new finding.

### Changed because of this

- Answers from the person are now written into the case file. **Tested again** on the shop, one run with Sonnet: the person told `build` to leave partner orders counting a repeated coupon, on purpose. `build` wrote that down and changed only the shop. A new session of `review`, not told about it, found the partner orders, saw the agreement and said **ready**.
- `setup` must run a check before it writes that something does not exist.
- `ship` does not accept a yes given before the person saw what will be sent.
- `build` says what to do without a branch naming style, and when tests cannot run.
- The history search in `investigate` and `review` skips mass edits. Before, it could print more than 100,000 file names.

### Compared with another public skill set

Three solved Django bugs, not used before, against [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) (version of 2026-12-19). Sonnet on both sides, one run each, same tickets, same rules, same starting code. Scored with Django's own tests from the real fixes, which were hidden and really run. Two small libraries that Django needs were replaced by stand-ins.

| Bug | These skills | The other set |
|---|---|---|
| A custom relation name is ignored | Pass | Pass |
| False "already exists" on values not generated yet | Pass | Missed unique constraints |
| Admin search crashes | Crash fixed, wrong rows for yes/no fields left | The same |
| All hidden tests pass | **2 of 3** | **1 of 3** |

- Neither side broke an existing test that was run (three to nine test folders per bug).
- Extra checks written afterwards: these skills also covered loading the related object in bug 1. The other set also covered "unique for date" in bug 2, which these skills and the real fix both miss.
- Cost: about 265,000 tokens against 248,000.
- **These skills were not followed fully.** No run wrote its case, build or review file, and one skipped the review. In the third bug the agent noticed the wrong rows, and reported them as a note instead of fixing them. The other set's agent did not mention them.
- The review could not run in a new session, because helpers were not allowed for either side.
- The margin is one bug in three. It shows a direction, not a winner for all cases. There was no run without any skills.

### Not tested

- Going from one step to the next without being asked. This was added after the tests, in which every step was started by hand
- `build` without a plan
- Haiku, and the current version of the whole flow with Opus 5.5
- A real commit, push, pull request, release or roll back
- New features, refactors, upgrades, very large work, and reviewing a plan
- Tickets read directly from Jira, Azure DevOps or GitHub
- Any tool other than Claude Code

## Earlier versions

### investigate

Real, already-fixed tickets from two large open-source codebases (Medusa and Liferay). Agents got the code as it was before each fix, with later history removed. Each agent's list of files to change was then compared with the files the real fix changed.

On four tickets not used while writing the skill (one run per ticket and model):

| Model | Complete without the skill | Complete with the skill |
|---|---|---|
| Opus | 2 of 4 | 4 of 4 |
| Sonnet | 3 of 4 | 3 of 4, with more extra files |

Later versions made agents show the cause step by step before listing files (fewer confidently wrong causes) and reuse existing code before designing new code.

Known limit: with Sonnet, case files list more places than the real fixes changed. A review step should trim them.

### review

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

### Both together

`investigate` wrote a case file, then `review` used it to check a change. Six cases, four of them half-done and two complete.

| | Sonnet, review only | Sonnet, both | Opus, review only | Opus, both |
|---|---|---|---|---|
| Right verdict | 5 of 6 | 4 of 6 | 5 of 6 | 6 of 6 |

- `investigate` named the place each half-done change later missed: 4 of 4 with Opus, 3 of 4 with Sonnet.
- With Sonnet, a gap in the case file was repeated in the review, and a side note became a blocker. `review` was changed afterwards to search on its own before opening the case file. That change has not been measured.
