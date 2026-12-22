---
name: review
description: Checks a code change against what it is meant to achieve, including places the change did not touch but should have, before it is pushed or merged. Use when asked to review, check or approve local changes, a diff, a branch or a pull request, or to say whether a fix is complete and ready to push.
---

# Review

Decide whether the change does what it is for, and whether anything it should have touched is still untouched. Leave the code as it is; the review is the deliverable.

The usual failure is reviewing only the lines in the diff. Those lines can be correct while the problem the change was meant to fix still happens through another path.

## 1. Write what the change must achieve

Find out what the change is for: the ticket, message or prompt that asked for it, including its comments, parent and linked items. If `.work/<request-id>/case.md` exists, read it too: it lists the places an earlier investigation expected to change. Treat it as a checklist to verify, not as proof.

If nothing says what the change is for, work it out from the diff and commit messages, write it down as your assumption, and ask when two readings would lead to different verdicts.

Before reading the diff, write the **rule** in your reply: one sentence that must hold once the change is in, in terms of the outcome the requester cares about.

- Request: "Coupon applied twice when I refresh the payment page."
- Rule: **an order never carries the same coupon twice.**

Words like "never", "must not" and "any" set how wide the rule is. Take them literally, within what can really happen (see step 4).

## 2. Check the changed lines

Read the whole diff (`git diff`, plus `git status` for new files), then the code around each change, not only the changed lines.

For each change, check that it does what it claims: the conditions, the cases it skips, empty and null values, error paths, and whether a check runs before or after the value it checks is used. Compare it with similar code that already works.

## 3. Find where the rule can still break

This is the step a review most often skips. Look for each of these, in code the diff did **not** touch:

- **Other ways in**: every caller, endpoint, job, import or admin action that reaches the same outcome without passing through the changed code.
- **Later gates**: the last step before the outcome becomes permanent (completing, publishing, paying, sending). Records saved before the fix, or by a path the fix missed, arrive here.
- **Other ways out**: every place the same data can be seen or inferred, including search indexes, filters, sorting, exports, events and logs.
- **Copies**: the same faulty logic written elsewhere. Search for a distinctive line of the code that was fixed.
- **Readers of what changed**: code that now receives a new null, error, value or order, including the user interface.

Search by name for the function, field or check that was changed, and open each use. Then run this for each changed file. It lists files that usually change together with it:

`bash <this skill's folder>/scripts/cochange.sh path/to/file`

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

**Sweep before the verdict.** Go back over every **Should**, **Question** and anything you called similar, related or a follow-up. For each one, write one line answering: *if this ships as it is, can the rule still be broken?* Yes means it becomes a **Blocker**. No means say what stops it.

## 5. Write the review

Verdict: **ready** only when there are no blockers.

```markdown
# Review: <request title or id>
**Rule:** <one sentence>
**Verdict:** ready | not ready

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

Leave out empty sections, except **Blockers** and **Not checked**: write "none" there only if that is true.

Save it as `.work/<request-id>/review.md` at the repository root, next to any case file. Do not commit it unless asked. If you were told to put the result somewhere else or in another format, do that instead and keep these distinctions.
