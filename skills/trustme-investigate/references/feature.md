# New behaviour

A new feature has no faulty line to find. What goes wrong instead: it is built in a way the project does not build things, it already exists in part, or it is missing from one of the places users expect it.

## Follow the closest existing feature

1. **Search for it first.** Part of what is asked may already exist under another name, behind a setting, or in a newer version of a library the project already has.
2. **Find the closest feature that works** and trace it from where the user starts to where the data ends up. Write the steps with `file:line`. This replaces the cause chain.
3. **List what that feature needed**: screens, endpoints, permissions, validation, storage, translations, settings, events, search, exports, documentation, tests. For each one, the new feature either needs it too or has a reason not to.

If two existing features do the same thing in different ways, follow the newer one, and name the one you did not follow.

## Decide before building

Write these under **Design choices**, each with your recommendation and one line of reasoning:

- What happens in the empty, failing and not-allowed cases.
- What happens to data that already exists. New columns, new required values and changed defaults all affect old records.
- Whether anything outside this repository depends on what changes: public endpoints, published packages, shared types.
- How it behaves with a realistic amount of data, if it reads lists, runs in a loop or runs on every request.

Prefer the choice that is easy to undo. Do not add options, settings or extension points nobody asked for.
