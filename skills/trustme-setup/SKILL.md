---
name: trustme-setup
description: Records the facts about a project that later work needs, such as exact versions, structure, conventions, and how to build and test, each with its source. Use once when starting work in a repository, when asked to set up or learn a project, or when its versions, build or structure have changed.
---

# Setup

Write a **project profile**: one page of facts, so later work follows this project instead of general habits. Every line comes from a file you opened or a command you ran, and names it. Never fill a gap from memory.

Change nothing in the project. Ask before you install, upgrade or start anything.

## 1. Read

- **Exact versions** of the language, framework and main libraries, from lock files first. A range such as "^4.2" is not a version. If parts of the repository differ, record each part.
- **Structure**: the folders that matter and how a new module is laid out.
- **Rules**: contributor guides, agent instruction files, style settings and pull request templates. Then the last 20 or so commits, which show what people really do.
- **Build, test and lint commands**: from the automated check files first, since those really run.
- **Where work lives**: `git remote -v`, ticket tracker, branch and commit style.
- **Do not edit**: generated and vendored files, and what they are generated from.
- **Avoid**: what the installed versions deprecate and people here might reach for, from build warnings, the installed source or its upgrade notes, with what this project uses instead.

"There is none" is a fact too: write it only after the check that would have found one. Otherwise write "not checked".

## 2. Try it

Confirm that the needed tools are installed in the right versions. Run the smallest test command that proves tests work here. Ask first if it takes more than a few minutes or needs an install or a service that is not running. Record **works**, **fails** with the reason, or **not tried**.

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
## Avoid
## Do not edit
## Where work lives
## Not known
```

Show the part above the line in your reply.

To refresh it, see what changed with `git diff --stat <commit id> -- <files>`, and read only those files again. If the profile and the project disagree, the project is right.
