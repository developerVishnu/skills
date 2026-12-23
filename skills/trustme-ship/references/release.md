# Release

## Before going live

Write these down and show them to the person. Going live needs its own yes.

1. **What people will notice**, in their words. This is also the release note. If they must do something, say it first.
2. **The way back.** The exact steps, how long they take, and who can do them. Check the hard cases:
   - Changed or deleted data does not come back when the code does. Say what would be lost.
   - A public endpoint or shared type that others already use cannot simply be removed again.
   - If there is no way back, say so plainly.
3. **The order.** What must be in place first: settings, secrets, database changes, other services. For a while the old and new versions may run side by side, so each must cope with the other's data.
4. **What to watch, and the limit.** One or two signs that it works and one or two that it does not, with the number at which you go back. Take today's numbers first, or there is nothing to compare with.
5. **When.** Not when nobody is there to watch.

Use the project's own release process. Do not invent one. If a part can go to a few people first, or be switched off without a release, prefer that.

## After going live

- Check that it is really the new version that is running.
- Repeat the steps from the original request, and see that the problem is gone.
- Watch the signs from point 4 for as long as the problem would need to show up.
- **Past the limit: go back first, find the cause afterwards.** Rolling back needs the person's yes as well, so have it ready to approve.

A new problem in production is a new request. Start it with an investigation, giving the time, the version and what changed.

## Close it

- Update the ticket, after showing the text.
- Suggest tickets for what was left in **Noticed** and **Not proven**, only those worth doing.
- If the work showed something about the project that the next person would want to know, add it to `.work/project.md`, with its source.
