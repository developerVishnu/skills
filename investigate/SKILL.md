---
name: investigate
description: Finds where a change belongs in a codebase and everything it touches, before any code is written. Use when given a ticket, bug report, feature request, chat message or prompt asking for a change, or a "where/why does this happen" question about existing code, especially in a large or unfamiliar repository, and before planning, estimating or implementing a change.
---

# Investigate

Produce a **case file**: where the change belongs, what else it touches, and what is still unknown. Leave the code as it is; the case file is the whole deliverable.

The usual failure is not missing the first right place. It is stopping there: a second place that breaks the same rule gets noticed, then written off as "optional" or "out of scope".

## 1. Write the rule

**Gather the whole request first.** A request can be a ticket from any tracker, a message or a prompt. For a ticket, read the description, acceptance criteria, every comment, attachments such as logs and screenshots, and the parent and linked items. A subtask often makes sense only inside its parent's goal. When comments disagree with the description, the latest decision wins; note the disagreement under **Unknown**.

Before opening any code, write the rule down in your reply. Every later decision is checked against this sentence, not against the request's wording.

Restate the request as one **rule** that must hold when the work is done, in terms of the outcome the reporter cares about, not the route they happened to describe.

- Request: "Coupon applied twice when I refresh the payment page."
- Route: refreshing the payment page must not re-apply the coupon.
- Rule: **an order never carries the same coupon twice.**

Words like "never", "must not", "any" and "everywhere" in the request set how wide the rule is. Take them literally.

If two readings of the request would lead to different changes, ask now, before investigating. If nobody can answer, state the reading you chose under **Unknown**.

## 2. Find the first place

Search for exact things from the request: error text, screen labels, routes, field names, setting names. Follow the code from there, reading only what connects.

In a large repository, `git grep -n "text" -- some/folder` is far faster than a recursive search. Start in the likely folder and widen when it comes up empty.

Hold at least two possible causes until the code rules one out. A matching name is only a lead.

Before looking for other places, write the **cause chain** in your reply: numbered steps from the reporter's action to the wrong result, each with the `file:line` you read.

1. `<file>:<line>`: what happens at this step
2. `<file>:<line>`: what happens next, up to the wrong result

If a step is a guess (code you did not open, a value you assumed), the cause is not found yet: read that code. If it is still a guess after that, say so in **Cause**. A file list built on a guessed cause is wrong however neat it looks.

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
- **Measured against the request's wording.** "The request only mentions X" describes the route. Judge by the rule.
- **Parked as Unknown.** If a search or opening one more file would answer it, do that now. A gap you can describe is a **Change**, not an Unknown. This includes bad records saved before the fix that a later gate would still let through.
- **Dropped because the fix is risky.** Not knowing how to fix a place safely does not make it safe. List it under **Change** and state the risk or the open design choice beside it.

A change that belongs in another module is still part of the request. Follow it there.

The same test keeps the list short. Ask of each candidate: *with every other Change made but not this one, can the rule still be broken?* No means it is not a **Change**, however worthwhile it is. That covers:

- earlier warnings or friendlier errors, when a later gate already enforces the rule;
- extra checks in front of code that already enforces it;
- tidying, shared helpers and nearby flaws that cannot break this rule.

Put those under **Noticed**, one line each.

**Reuse before you design.** Before proposing new code for a **Change** (a new endpoint, filter, check or helper), search for code that already does that job: an existing endpoint, a sibling feature that works correctly, a validation used elsewhere. If one exists, the change is to use it, and the case file says so under **Reuse**. Of two ways to restore the rule, list the one that touches fewer places; mention the other under **Noticed**.

Finish when every row has a label, every **Safe** has a `file:line`, and no **Unknown** could be answered by reading more code.

## 5. Write the case file

Keep it to about a page.

```markdown
# <request title or id>
**Rule:** <one sentence>
**Cause:** <the cause chain, shortened to its key steps with file:line>
**Size:** small | medium | large: <one line why; for large, how to split it>

## Change
- `path:line`: what changes, and how the rule breaks without it
## Safe
- `path:line`: what already protects it
## Unknown
- <question>: what would settle it
## Reuse
- `path`: existing code to use or pattern to follow
## Prove it
- <test or steps that fail now and pass afterwards, one per Change>
## Noticed
- <separate problems, not part of this request>
```

**Size:** small is one place in one module; medium is several places or modules with one clear design; large has open design choices or would need several reviewable changes. A large request should be split before anyone builds it.

Save the case file as `.work/<request-id>/case.md` at the repository root, so later steps and new sessions can read it. Use the ticket id, or a short name for a message or prompt. Do not commit it unless asked. If you were told to put the result somewhere else or in another format, do that instead and keep these distinctions.

Leave out empty sections, except **Unknown**: write "none" there only if that is true.
