# Refactors and upgrades

The rule for both: **people using the product notice nothing**, except what the plan says will change.

## Refactor

1. Find the tests that cover the code today. Run them and keep the result.
2. If the behaviour is not covered, write tests for what it does **now**, including the odd parts. Something may rely on them. Those tests pass before you start.
3. Change the structure in small steps, with the tests passing after each one.
4. Do not mix in behaviour changes. If you find a bug, write it down and leave it.

## Upgrade or replacement

1. Read the release notes for every version between the installed one and the new one, not only the last. List what breaks, what is deprecated and what changes silently, such as defaults.
2. Search the project for each item on that list. Silent changes matter most, because no build error will point at them.
3. Check that everything else in the project accepts the new version.
4. Upgrade one thing at a time. Use the project's own tool, so that the lock file changes with it.
5. Fix the warnings the new version adds in code you touch. List the rest.

## Removing something old

Search for uses as text as well as by reference: configuration, templates, scripts, documentation and other repositories. Move every use first, then remove. If you cannot see all the users, mark it deprecated in the project's own way and leave removal for a later release.
