# Ticket check

Use this alone when asked to review a ticket, or as step 1 of an investigation when the request makes claims about the code.

A ticket mixes three things: what someone saw, what they think causes it, and what they want done. The first is evidence. The other two can be wrong.

## Check each point

Split the ticket into separate points. A sentence can hold more than one. Give each point one label, and the proof for it.

| Label | Means | Proof |
|---|---|---|
| **Right** | The code agrees | `path:line` |
| **Wrong** | The code shows something else | `path:line`, and what is true instead |
| **Already done** | The behaviour asked for exists | `path:line` or the commit that added it |
| **Not needed** | The goal is met without this point | What meets it instead |
| **Separate** | Real work, but the goal can be reached without it | Why it can ship alone |
| **Can't tell** | The code cannot answer it | Who or what can |

- Check the point itself, not whether it sounds reasonable. "The export ignores the date filter" is checked by reading the export.
- A suggested solution is one option. If a smaller or safer one reaches the goal, say so and label the suggestion **Not needed**.
- "Works on version X" or "supported since Y" is checked against the version this project uses, not the newest one.
- A symptom is not wrong because you cannot find its cause. Use **Can't tell** and say what you searched.

## Is anything missing?

Say so if the ticket leaves out something that would change the work: how to reproduce it, who is affected, what should happen in the empty, failing or not-allowed case, or how anyone will know it is finished.

## What to do with the result

- Never change the request silently. A wrong point is reported with its proof, and the requester decides.
- Carry on with the points that are right. Stop only if the wrong point is the main one, so that nothing sensible is left to plan.
- For each **Separate** point, write a ticket someone else could pick up: a title, two or three sentences on the problem, and how to tell it is done. Do not create or post it unless asked.

If the ticket check was all that was asked for, write the brief, the table of points and any suggested tickets, and stop there.
