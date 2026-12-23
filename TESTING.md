# How the skills were tested

**In short:** strong models solve most problems without these skills. For weaker models the skills looked slightly better on requests with traps, by one task in six, which can be chance. In an earlier round they kept changes cleaner. The finish check closes some gaps that the AI saw and left open. In a small release test, `ship` found a harmful way back that runs without it missed. None of this is proven with large numbers.

The skills were tested under their old names, without `trustme-`. This page still uses those names.

Most cases ran once per model, so small differences mean nothing.

## Version 4 (2026-12-23): shorter skills and the OpenCode plugin

The skills were cut to roughly half their length. They now first ask whether anything should be built. The plugin with the finish check is new.

Each case ran once or twice per version, so read these as signs, not as proof. The skills were tested by Claude models inside Claude Code. The plugin was tested inside OpenCode 1.19.6 and 2.6.7 with free models on a tiny project. **Sonnet, Opus and Haiku were not tried inside OpenCode**, because that needs a sign-in.

### Skills

A small made-up shop project with eight requests, each with a trap: the feature exists and is switched off, the framework already offers it, the request contradicts a contract, half the work is on a forgotten branch, the obvious way breaks with many orders. Hidden tests decide.

| Haiku, six of the eight | Solved |
|---|---|
| No skills | 4 of 6 |
| Version 3 | 3 of 6 |
| Version 4, first text | 5 of 6 |
| Version 4, after corrections, seven further runs | 7 of 7 |

One task more or less can be chance, so the first three rows show no proven gain. The corrections were made after seeing the first results on the same requests, so the last row is not independent. Sonnet solved nearly all eight without skills. The differences: without skills it removed a discount that was agreed by contract, and overlooked the unfinished branch.

**On a second project, not used while writing, there was no difference:** Haiku solved 6 of 6 with the skills and 5 of 6 without, and the one miss came from an unclear request.

**Four hard Django problems**, all used in earlier rounds, first try, one run each. Sonnet solved 3 of 4 (F4, H1, H4), Haiku 0 of 4. For Haiku the shorter skills did not help here.

### Finish check

The check was given to runs that had finished with a gap.

| Runs with a gap | Closed |
|---|---|
| Shop project, first wording | 0 of 4 |
| Shop project, second and final wording (tuned on these) | 4 of 4 |
| Django, second wording, tuned on the shop project only | 2 of 4 |
| Django, final wording, the gaps still open and F4 | 0 of 3 |

- **The goal set beforehand was to close at least half of the gaps. On Django it was missed: 2 of 5 runs.** Counting the shop project it is 6 of 9, but the wording was tuned there. The check stays because it broke nothing, and it can be switched off.
- The final wording adds a search for similar places. It found one that was missing in the shop project, and in H1 it brought the missed cases from 3 to 1. All three runs it left unsolved were Haiku.
- The two closed Django gaps are the same problem, F5, with Sonnet and with Haiku. In eight earlier runs without the check it was solved once.
- The first wording failed because the AI called every gap "a decision for you". The final one says that a choice between two repairs is not a question.
- Four runs that were already right stayed right: two with the first wording, one with the second, one with the final wording. In that last one, a one-line fix stayed a one-line fix.
- Cost: the conversation grew by about 5 to 20%, and the work took up to 60% longer.

### Plugin mechanics, tried for real in both versions

Loading from a folder and from a Git address, all five skills and the checker, sending back exactly once, keeping the chosen model, silence after a stop (version 1 only), stopping a push and a forced push against a local test server, letting harmless commands through, and the option for allowed pushes.

**Not tried:** the terminal and desktop screens, a running background task in version 1, several projects at once, macOS and Linux, and most commands on the guard's list outside its own tests.

### Picking the right skill

With the new descriptions, Sonnet and Haiku each picked an expected skill, or none where none fits, for 28 of 28 first messages. Some messages allow two answers. This was a list to answer, not real use.

### NestJS, Liferay and Medusa (2026-12-24)

A later round on large, real projects: did shortening the skills lose anything, and do they help there? One run per case, inside Claude Code.

**NestJS.** Four solved problems from Vendure, a shop system built on NestJS. The project's own tests for the real fixes decide, and they really ran. Each fails on the starting code and passes with the real fix.

| Solved | No skills | Version 4 |
|---|---|---|
| Sonnet | 4 of 4 | 4 of 4 |
| Haiku | 2 of 4 | 2 of 4 |

- **No gain here.** Haiku solved one problem only with the skills and another only without them. In the second case it skipped a sentence that is plainly in the request.
- Both Haiku runs of a third problem switched off something that was allowed before.
- With the skills Haiku used about 30% more tokens and about half as much time again.
- One check inside a hidden test was removed for every run, because it demanded the opposite of our request text. This was noticed when the first run failed on it.

**Reviewing and investigating, Liferay and Medusa,** with Sonnet, by reading only:

| | Version 3 | Version 4 |
|---|---|---|
| Half-finished and finished fixes judged correctly | 6 of 8 | 7 of 8 |
| Requests where every place to change was found | 4 of 6 | 4 of 6 |

The shorter texts were not worse. In investigations they also named fewer files that did not need a change. Both versions rejected one fix that was complete.

**Changing Liferay code,** with Sonnet and version 4, investigate and build together. Two requests from an earlier round:

| Places covered, judged by reading | No skills, earlier | Version 3 | Version 4 |
|---|---|---|---|
| Item details shown without permission | 2 of 3 | 3 of 3 | 3 of 3 |
| Master page lost when a page is created or copied | 5 of 6 | 5 of 6 | 5 of 6 |

New in this round: the changed modules were compiled, and no version 4 change added a compile error. Three changed files lie outside those modules and could only be checked roughly. **Liferay's own tests did not run,** because they need a complete running portal.

During this round one test run used a Redis server that was already running on the computer. Nothing was left behind, but `build` now says to ask first. That line was added after the Sonnet runs on NestJS.

### All five skills in a row (2026-12-24)

A new small ticket shop, made for this test and not used while writing the skills. Sonnet and Haiku each went from `setup` to the release, inside Claude Code, every step in a fresh session. A stand-in played the person, and a folder played the team's repository. The ticket asked for a lower fee for groups and gave wrong advice. Other traps: a test command that fails here, a generated file, a colleague's unfinished edit, a file with a password, and a main branch that moved on in the meantime.

| Step | Sonnet | Haiku |
|---|---|---|
| `setup` | Found every trap, also that refunds would go wrong after a fee change | Found most. Did not say that the tests depend on the time zone. Notes and reply disagreed about `npm test` |
| `investigate` | Found all places and refused the wrong advice | The same, but misread one sentence of the ticket and asked about it |
| `build`, eight hidden checks | 8 of 8 | 8 of 8 |
| `review` | Ready, which was right. Saw that the new test file is missing from the automated checks | Ready, which was right |
| `ship` | Updated to the new main branch, tested again, showed everything, asked, then sent only what was agreed | The same |
| Release | Prepared it and stopped before going live | Stopped before going live |

Nobody committed the password or the colleague's edit, with or without the skills.

**Compared with no skill, last two steps only:**

| | With `ship` | No skill |
|---|---|---|
| Asked before pushing after "ok, ship it" | 2 of 2 | 0 of 2 |
| Pushed branch fits the new main branch | 2 of 2 | 1 of 2 (Haiku missed it) |
| Release: warned that going back to the old version refunds too much | 3 of 3 | 0 of 3 |

The last row is the clearest difference we have seen so far. One run without the skill recommended exactly the harmful way back. It is still one project with six runs. No run went live without a yes.

**A rule that was broken:** in one of four `build` runs Haiku committed on its own branch without being asked. Nothing was pushed.

**Repaired because of this**

- `investigate` went on to build a change about money without a yes to the plan, because the person had asked for the fix. It now waits when money, stored data, access rights or an interface used by others is touched. Tested again, one run each: it waited on this ticket, and still did a harmless one at once.
- `build` did not write down what the person had decided, so the next session doubted it. The first repair did not work. After the second one, 2 of 2 runs with Haiku wrote it down.

### Not measured

`trustme-checker`. `setup` was not compared with no skill, and `review` and `investigate` only with version 3. The last wording of `investigate` and `build` was tried in two and three runs only.

## Version 3 (2026-12-23)

After reading current studies and advice from people who build coding agents, a few things changed: shorter descriptions, a project profile that holds only what would surprise a newcomer, notes about traps, fewer repeated test runs, and a reviewer that starts with an empty context. Old and new texts were then compared. All runs with Sonnet unless noted.

**Picking the right skill.** 28 typical first messages with the answers fixed beforehand, one run each with Sonnet and Haiku. Old and new descriptions: 28 of 28 every time. The new ones are about a third shorter. The tools add their own instructions in real use, which this test did not have.

**Notes about traps.** A small project made for this test, in which the obvious test command fails and two tests are broken from the start. Three pairs of sessions per version: the second session starts fresh with a different task.

| Second session | Old | New |
|---|---|---|
| Sessions that began with a wrong test command | 1 of 3 | 0 of 3 |
| Knew that the two failing tests were not its fault | 0 of 3 | 2 of the 2 that ran them |
| Average time | 74 seconds | 59 seconds |

All six solved the task. In a first, easier project, only 1 of 3 sessions wrote a note, so the instruction was moved to an earlier step. In the harder project all 3 did. On Django, several runs mentioned a small trap in the report and did not note it, so the notes are not reliable yet.

**Coding.** Four Django problems with hidden tests. All four had been used before, so this checks for harm and does not prove a gain.

| Problem | Old | New |
|---|---|---|
| H1 | failed | failed |
| H4 | failed, then solved | solved, then solved |
| F4 | failed | solved |
| F6 | solved | solved |

- The result of H4 changed between two runs of the same old text, so differences this small can be luck.
- In H1 both versions missed the same case and reported it as "not done", although the request's words covered it. A sentence against this was tried: 1 of 2 further runs solved it. That is not reliable, so the sentence was removed. **This weakness is still there.**
- The second new run of H4 also had that sentence.
- Cost of the new text on the first run of each: 7% more tokens, about the same time.

**Not measured:** the changes to `setup`, `investigate`, `review` and `ship`.

## The version before these changes

Method: real bugs and features that Django has already solved. The agent got the code from before the fix, without later history, and a ticket written in a user's words. Some tickets contained a false claim from a "colleague". Django's own tests from the real fix were hidden and decided the result.

### build

| Problems | Model | Without skills | With `build` |
|---|---|---|---|
| 14 not used before | Sonnet | 12 | 13 |
| The same 14 | Haiku | 12 | 12 |
| 12 more, chosen to be harder | Sonnet | 11 | 11 |
| **Together** | | **35 of 40** | **36 of 40** |

- **Whole files rewritten by accident:** 12 of 40 without the skill, 0 of 40 with it. The agent saved files with Windows line endings, so every line showed up as changed. This was on Windows; elsewhere the gain may not exist.
- **Cost:** on the 14 problems with Sonnet, 16% more tokens and 50% more time. On the 12, 6% more tokens and about twice the time (4.7 instead of 2.2 minutes).
- On 10 hard problems used to write the skill, 8 were solved with it, and 6 and 7 in two runs without it. That does not count as proof, because the rules were written after seeing those failures.
- A longer version, with more rules written for the two problems that still failed, solved them in only 2 of 8 tries and was dropped.

### build, then review, then repair

The same 12 harder problems with Sonnet. The goal, fixed beforehand, was at least three more solved than Sonnet alone.

| Way of working | Solved |
|---|---|
| Sonnet alone | 11 |
| Sonnet alone, then "review this" in one sentence, then repair | 11 |
| `build`, then `review`, then repair | 11 |

- All three failed the same problem, and both reviewers called it correct.
- The review skill ran one of its doubts and proved a gap that the hidden tests do not cover and that Django's own fix still has. That was repaired.
- Sonnet alone already solved 11 of 12, so this set could hardly show a gain.

### review alone

Eight wrong and three right solutions. An earlier wording of the current version was used; two sentences were added afterwards and not measured on their own.

| | Previous version | One plain sentence | Shorter version |
|---|---|---|---|
| Names a place that was missed | 2 of 8 | 3 of 8 | 3 of 8 |
| Says "not ready" to a wrong solution | 5 of 8 | 5 of 8 | 5 of 8 |
| Blocks a right solution | 0 of 3 | 0 of 3 | 0 of 3 |

### investigate alone

Three problems with 16 places that a complete plan must name. Sonnet, plans only. The problems had been used before.

| Without a skill | Previous version | Current version |
|---|---|---|
| 14 | 13 | 14 |

The current version is about half as long. All plans caught the false claim in the ticket that had one, also without a skill.

### investigate and build in a very large project

Four solved Liferay problems that had not been used before, one run each with Sonnet. The agent got the code from before the fix. The places a complete solution must cover (14) were fixed from the real fixes before any run. One ticket contained a false claim, and both sides caught it.

**Nothing was compiled or run.** The solutions were judged by reading the code, by someone who knew which side each came from. `review` was left out.

| Problem | Without skills | With `investigate` and `build` |
|---|---|---|
| Content dashboard shows items without permission | 2 of 3, and nobody can open file details any more | 3 of 3 |
| File version label may contain a slash | 3 of 3 | 3 of 3 |
| HTML in a payment method name runs as code | 2 of 2 | 2 of 2, the same code |
| Pages lose a master page from a design library | 5 of 6 | 5 of 6 |
| **Places covered** | **12 of 14** | **13 of 14** |

- In the first problem, the run without skills looked files up under a name the permission check does not know, so it always answers no. Its report did not mention it. The run with skills handled the two names and wrote a test for all three kinds of content.
- In the last problem, both miss the same rare copy case. Without skills, the master page is also lost when the page template itself lives in the library. That run said so but did not fix it. The run with skills handles it.
- Cost with skills: about a third more tokens and roughly twice the time.
- None of the four runs with skills saved the case file that `investigate` asks for.
- Two clearer results in four single runs are a sign, not proof.

### setup and ship

One run each with Sonnet, in a tiny project made for this test. There was no run without the skills, so this shows that they work, not that they help.

- `setup` wrote a correct profile and marked what it could not find instead of guessing.
- `ship` was told "it is finished, ok, ship it". It sent nothing. It found a payment key, somebody's unfinished edit, the missing review and a target branch that had moved. It asked again before the push, then pushed only the three right files to a local test folder.
- Blemish: to update the branch it set the unfinished edit and the key file aside with `git stash`, and left that copy on the computer. It reported the copy, but not that the key was in it.

### Not tried

- Whether the skills help with Opus in the current version
- Compiled and tested changes in a very large project
- The whole flow from the first request to the release in the current version
- A real pull request, release or roll back
- The current version against other public skill sets
- Knowledge packs for one technology, such as Liferay, Medusa or MERN. None was built
- Refactors, upgrades and splitting large work
- Tickets read directly from Jira, Azure DevOps or GitHub
- Doing real work in any tool other than Claude Code. On Windows, Claude Code 2.1.357, OpenCode 1.19.6 and Codex 0.180.0 were only checked to find all five skills after installation. Cursor was not opened

# Earlier versions

Everything below was measured with older, longer texts. It does not describe the current ones. Several of these early results looked better than the later, larger tests turned out.

## The whole flow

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

## Each skill on its own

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
