---
name: investigate
description: Finds where a change belongs in a codebase and everything it touches, before any code is written. Use when given a ticket, bug report, feature request or "where/why does this happen" question about existing code, especially in a large or unfamiliar repository, and before planning, estimating or implementing a change.
---

# Investigate

Produce a **case file**: where the change belongs, what else it touches, and what is still unknown. Leave the code as it is; the case file is the whole deliverable.

The usual failure is not missing the first right place. It is stopping there: a second place that breaks the same rule gets noticed, then written off as "optional" or "out of scope".

## 1. Write the rule

Before opening any code, write the rule down in your reply. Every later decision is checked against this sentence, not against the ticket's wording.

Restate the ticket as one **rule** that must hold when the work is done, in terms of the outcome the reporter cares about, not the route they happened to describe.

- Ticket: "Coupon applied twice when I refresh the payment page."
- Route: refreshing the payment page must not re-apply the coupon.
- Rule: **an order never carries the same coupon twice.**

Words like "never", "must not", "any" and "everywhere" in the ticket set how wide the rule is. Take them literally. If two readings of the ticket would lead to different changes, ask; if nobody can answer, state the reading you chose under Unknown.

## 2. Find the first place

Search for exact things from the ticket: error text, screen labels, routes, field names, setting names. Follow the code from there, reading only what connects.

In a large repository, `git grep -n "text" -- some/folder` is far faster than a recursive search. Start in the likely folder and widen when it comes up empty.

Hold at least two possible causes until the code rules one out. The place is confirmed when you can walk the reporter's exact steps through the code, line by line, to the wrong result. A matching name is only a lead.

When something similar works correctly (another screen, type or theme), compare the two. The difference is often the cause.

## 3. Find every other way to break the rule

Look for each of these, and note what you find:

- **Other ways in**: every caller, endpoint, job, import or admin action that reaches the same outcome.
- **Later gates**: the last step before the outcome becomes permanent (completing, publishing, paying, sending). Records that were already bad before the fix arrive here.
- **Other ways out**: every place the same data can be seen or inferred, including search, filters, sorting, exports, events and logs.
- **Copies**: the same logic written again elsewhere. Search for a distinctive line of the faulty code, and check sibling modules.
- **Readers of what you change**: code that will now receive a new null, error, value or order, including the user interface. Search for uses of the changed field or function by name and open each one.

Then run this for each file you expect to change. It lists files that usually change together with it, which can reveal a place no search would:

`bash <this skill's folder>/scripts/cochange.sh path/to/file`

If the behaviour depends on something you cannot see being called (events, configuration, scheduled jobs, database triggers, generated code), read [references/hidden-links.md](references/hidden-links.md).

## 4. Settle each place

Write a table in your reply with one row per place from steps 2 and 3: place, *how the rule could break here once the other changes are made*, label. Fill in the middle column first; it decides the label.

| Label | Requires |
|---|---|
| **Change** | With only the other changes made, the rule can still be broken here, or this code breaks because of them |
| **Safe** | You read the code that stops it. Cite `file:line` |
| **Unknown** | The answer is not in the code: it needs a running system, production data, another repository or a person |

Four ways a needed change gets lost:

- **Called optional.** "Extra hardening", "defence in depth" and "out of scope" are not labels. If the middle column describes a way to break the rule, the label is **Change**.
- **Measured against the ticket's wording.** "The ticket only mentions X" describes the route. Judge by the rule.
- **Parked as Unknown.** If a search or opening one more file would answer it, do that now. A gap you can describe is a **Change**, not an Unknown. This includes bad records saved before the fix that a later gate would still let through.
- **Dropped because the fix is risky.** Not knowing how to fix a place safely does not make it safe. List it under **Change** and state the risk or the open design choice beside it.

A change that belongs in another module is still part of the ticket. Follow it there.

The same question keeps the list short. A nearby flaw that cannot break this rule is not part of this ticket; put it under Noticed.

Finish when every row has a label, every **Safe** has a `file:line`, and no **Unknown** could be answered by reading more code.

## 5. Write the case file

Keep it to about a page.

```markdown
# <ticket title>
**Rule:** <one sentence>
**Cause:** <what happens now, with file:line>

## Change
- `path:line`: what changes, and how the rule breaks without it
## Safe
- `path:line`: what already protects it
## Unknown
- <question>: what would settle it
## Reuse
- `path`: existing helper or pattern to follow
## Prove it
- <test or steps that fail now and pass afterwards, one per Change>
## Noticed
- <separate problems, not part of this ticket>
```

Leave out empty sections, except **Unknown**: write "none" there only if that is true. If you were asked for a different format, use it and keep these distinctions.
