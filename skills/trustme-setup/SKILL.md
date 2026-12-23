---
name: trustme-setup
description: Records a project's exact versions, working commands and traps. Use once when starting in a repository, when asked to set up or learn a project, or when its versions or build changed.
---

# Setup

Write a **project profile**: at most one page of facts that someone new would get wrong. Leave out what a look at the folders or the readme shows; a summary of those costs time in every later session and helps nobody. Every line comes from a file you opened or a command you ran, and names it. Never fill a gap from memory.

Change nothing in the project. Ask before you install, upgrade or start anything.

## 1. Read

- **Exact versions** of the language, framework and main libraries, from lock files first. A range such as "^4.2" is not a version. If parts of the repository differ, record each part.
- **Structure**: only what surprises, such as a change that always needs a second file, or two folders that look alike and only one is used.
- **Rules**: contributor guides, agent instruction files, style settings and pull request templates. Then the last 20 or so commits, which show what people really do.
- **Build, test and lint commands**: from the automated check files first, since those really run.
- **Where work lives**: `git remote -v`, ticket tracker, branch and commit style.
- **Do not edit**: generated and vendored files, and what they are generated from.
- **Avoid**: what the installed versions deprecate and people here might reach for, from build warnings, the installed source or its upgrade notes, with what this project uses instead.

"There is none" is a fact too: write it only after the check that would have found one. Otherwise write "not checked".

## 2. Try it

Confirm that the needed tools are installed in the right versions. Run the smallest test command that proves tests work here. Ask first if it takes more than a few minutes or needs an install or a service that is not running. Record **works**, **fails** with the reason, or **not tried**.

Write under **Traps** what went wrong on the way: the obvious command that does not work here and the one that does, and tests that already fail without any change, by name. That list is never complete, so a failure that is not on it still has to be checked against the unchanged code.

## 3. Write it down

Save it as `.work/project.md` at the repository root. Unless `.work/` is already ignored, add it to the file printed by `git rev-parse --git-path info/exclude`. Never write down passwords, tokens or private addresses: name the setting, not its value.

```markdown
# <project name>
**What it is:** <one or two everyday sentences>
**Ready to work here?** <can it be built and tested on this computer; if not, what is missing>
**Your decision:** <questions, or "Nothing needed from you">

---
# Details
Read from commit <id> on <date>
## Versions
## Structure
## Rules to follow
## Commands
## Traps
## Avoid
## Do not edit
## Where work lives
## Not known
```

Leave out empty sections. Show the part above the line in your reply. If the project has an `AGENTS.md` or `CLAUDE.md` that lacks the commands or traps, offer the exact lines to add, because every session reads that file.

To refresh it, see what changed with `git diff --stat <commit id> -- <files>`, and read only those files again. If the profile and the project disagree, the project is right.
