---
name: review
description: Checks a change or a plan against what it is meant to achieve, including places it did not touch but should have, before it is pushed or merged. Use when asked to review, check or approve local changes, a diff, a commit, a branch, a pull request or a plan, or to say whether a fix is complete and ready to push.
---

# Review

Decide whether the change does what it is for, and whether anything it should have touched is still untouched. Leave the code as it is; the review is the deliverable.

The usual failure is reviewing only the lines in the diff. Those lines can be correct while the problem the change was meant to fix still happens through another path.

To get the change from a commit, a branch or a pull request, or to review a plan, read [references/sources.md](references/sources.md). For local changes, use `git status` and `git diff HEAD`. To check whether a ticket is right, use an investigation instead.

If you wrote the change earlier in this conversation, say so and suggest a review in a new session. People and models both excuse their own gaps.

## 1. Write what the change must achieve

Find out what the change is for: the ticket, message or prompt that asked for it, including its comments, parent and linked items. If an earlier investigation left a case file (`.work/<request-id>/case.md`), leave it closed until the end of step 3. Read first, its list becomes your list, and whatever it missed you miss too.

If nothing says what the change is for, work it out from the diff and commit messages, write it down as your assumption, and ask when two readings would lead to different verdicts.

Before reading the diff, write the **rule** in your reply: one sentence that must hold once the change is in, in terms of the outcome the requester cares about.

- Request: "Coupon applied twice when I refresh the payment page."
- Rule: **an order never carries the same coupon twice.**

Words like "never", "must not" and "any" set how wide the rule is. Take them literally, within what can really happen (see step 4).

## 2. Check the changed lines

Read the whole diff, including new files, then the code around each change, not only the changed lines.

For each change, check that it does what it claims: the conditions, the cases it skips, empty and null values, error paths, and whether a check runs before or after the value it checks is used. Compare it with similar code that already works.

Then look for these, using `.work/project.md` or the project's lock files for versions:

- **Hidden symptom**: the error is swallowed, retried or special-cased, and the cause is still there.
- **Weakened test**: an assertion removed, loosened or skipped to make the change pass.
- **Wrong version**: a feature the installed version does not have, or a new use of something it marks as deprecated.
- **Cost**: a query or remote call per item, everything loaded to use a part, or new work on every request. Say how much data makes it matter.
- **Access and input**: a new way to reach data without the permission check that similar code makes, or outside input used without validation.
- **More than was asked**: changes the request does not need.

## 3. Find where the rule can still break

This is the step a review most often skips. Look for each of these, in code the diff did **not** touch:

- **Other ways in**: every caller, endpoint, job, import or admin action that reaches the same outcome without passing through the changed code.
- **Later gates**: the last step before the outcome becomes permanent (completing, publishing, paying, sending). Records saved before the fix, or by a path the fix missed, arrive here.
- **Other ways out**: every place the same data can be seen or inferred, including search indexes, filters, sorting, exports, events and logs.
- **Copies**: the same faulty logic written elsewhere. Search for a distinctive line of the code that was fixed.
- **Readers of what changed**: code that now receives a new null, error, value or order, including the user interface.

Search by name for the function, field or check that was changed, and open each use. Then look at what usually changes together with each changed file:

1. `git log --no-merges -n 10 --format="%h %s" -- path/to/file` lists its last changes.
2. For those about similar behaviour, `git show --shortstat --format= <id>` gives the number of files. Skip mass edits with more than about 60, then list the others with `git show --name-only --format= <id>`. If a message names a ticket, `git log --format=%h --grep=<ticket>` finds its other commits.

Write down the places you found. **Then open the case file**, if there is one, and compare:

- **Only in the case file:** open the code and judge it yourself. Its labels are claims to check, including the ones that say a place is safe.
- **Only in your list:** keep it. The case file not mentioning a place says nothing about whether it is safe.
- **Side notes** (such as "Noticed" or "Unknown"): leads, not requirements. One becomes a blocker only if you can show, with real inputs, that it breaks the rule from step 1 or something that worked for this project's own code or documented use.

## 4. Judge each finding

| Severity | When |
|---|---|
| **Blocker** | The rule can still be broken, through the change or around it, or the change breaks something that worked |
| **Should** | A real weakness that does not break the rule: a missing test, a misleading message, a fragile spot |
| **Nit** | Style, naming, wording |

Five ways a review gets the severity wrong:

- **Excused as old.** "This existed before the change" does not lower the severity. If the gap breaks the rule from step 1, it is a **Blocker**, however old it is.
- **Excused as out of the diff.** A blocker is often in a file the diff never opened. That is where step 3 looks.
- **Measured against the request's wording.** "The request only names X" describes how the problem was reported, not where it can happen. A copy of the same fault in Y breaks the same rule: **Blocker**.
- **Deferred.** "Worth a follow-up ticket", "fix here or later" and "check with the requester" do not lower the severity. If the change ships as it is and the rule still breaks, it is a **Blocker**. Put a question under **Questions** only when every answer the requester could give keeps the rule.
- **Raised for something that cannot happen.** A gap is a blocker only if you can say how it happens with real inputs and real data. Before calling it one, check for deliberate limits: tolerances, rounding, validation upstream, and tests that pin the behaviour on purpose. If the request's wording seems to forbid a deliberate limit, raise it as a question, not a blocker.

Keep the review about this change. Point out where a fix is needed; leave the redesign to whoever fixes it.

**Already agreed.** A loss or limit listed under `## Agreed` in the case file is not a blocker. Report it under **Should** if the person may not have known how far it goes. An open question with no recorded answer is not agreement: ask.

**Sweep before the verdict.** Go back over every **Should**, **Question** and anything you called similar, related or a follow-up. For each one, write one line answering: *if this ships as it is, can the rule still be broken?* Yes means it becomes a **Blocker**. No means say what stops it.

## 5. Write the review

Verdict: **ready** only when there are no blockers.

Save it as `.work/<request-id>/review.md` at the repository root, next to any case file, and do not commit it. Keep `.work/` out of version control: unless it is already ignored, add `.work/` to the file printed by `git rev-parse --git-path info/exclude`. If told to use another place or format, do that and keep these distinctions.

The top part is for a person who does not read code. Write it last, in everyday words: no file or code names, and nothing the details do not show.

```markdown
# Review: <plain title>
**Verdict:** Ready | Not ready
**Why:** <one or two sentences: what still goes wrong, and for whom>
**What must be fixed:** <in everyday words, or "Nothing">
**How sure:** <what was checked by reading, what was run, what was not checked>
**Your decision:** <questions with your recommendation, or "Nothing: ready to be sent">

---
# Details
**Rule:** <one sentence>
## Blockers
- `path:line`: what is wrong, and how the rule still breaks (inputs or steps)
## Should
- `path:line`: ...
## Nits
- `path:line`: ...
## Questions
- <for the requester: assumptions, deliberate limits that seem to conflict with the request>
## Not checked
- <what you could not verify, such as tests you could not run>
```

Leave out empty sections, except **Blockers** and **Not checked**: write "none" there only if that is true. Show the top part in your reply and stop there: whoever asked for the review takes the next step. If the person asked for it themselves and the verdict on their own change is ready, offer to prepare the push with the [ship skill](../ship/SKILL.md). Post nothing to a pull request or ticket until the person has seen the exact text and agreed.
