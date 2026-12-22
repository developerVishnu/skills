---
name: setup
description: Records the facts about a project that every later step needs, such as exact versions, structure, conventions, and how to build and test, each with its source. Use once when starting work in a repository, when asked to set up or learn a project, or when its versions, build or structure have changed.
---

# Setup

Produce a **project profile**: one page of facts about this project, so later work follows the project instead of general habits.

The usual failure is writing what projects like this normally do. Every line in the profile comes from a file you opened or a command you ran, and says which.

Change nothing in the project itself. Do not install, upgrade or start anything without asking.

## 1. Read before asking

| Fact | Where to look |
|---|---|
| Exact versions of the language, framework and main libraries | Lock files first, then dependency and build files, container files, version files. A range such as "^4.2" is not a version: find what is installed or locked |
| Structure | Top-level folders, workspace or module files. In a large repository, describe the parts that matter and how a new module is laid out |
| Rules people wrote down | Contributor guides, agent instruction files, code style and lint settings, pull request templates |
| Rules people follow | The last 20 or so commits: message style, branch names, whether tests and release notes come with changes |
| Build, test and lint commands | Automated check files, since those are the commands that really run, then scripts and guides |
| Where work lives | `git remote -v`, commit messages and templates usually show the ticket tracker and code host |
| Do not touch | Generated folders, vendored code, files that say they are generated and from what |

"There is none" is a fact like any other: write it only after running the check that would have found one. Otherwise write "not checked".

If parts of the repository use different versions, record them per part.

## 2. Check what you can

- Confirm that the tools the commands need are installed, and compare their versions with what the project asks for.
- Run the smallest test command that proves tests work here: one file or one module. If it would take more than a few minutes, needs an install, or needs a service that is not running, ask first.
- Record the result as it is: **works**, **fails** with the reason, or **not tried**.

## 3. Note what the versions rule out

For the framework and main libraries, look for deprecation warnings in the build output, "deprecated" marks in the installed source, and the upgrade notes that come with it. List only what someone working here is likely to reach for by mistake, with what the project uses instead. If you could not check, write "not checked". Do not fill this in from memory.

## 4. Write the profile

Save it as `.work/project.md` at the repository root. Keep `.work/` out of version control: unless it is already ignored, add `.work/` to the file printed by `git rev-parse --git-path info/exclude`.

```markdown
# <project name>
**What it is:** <one or two everyday sentences>
**Ready to work here?** <can it be built and tested on this computer; if not, what is missing>
**Your decision:** <questions, or "Nothing needed from you">

---
# Details
Read from commit <id> on <date>
## Versions
| What | Version | Read from |
## Structure
- `path`: what lives here
## Rules to follow
- <rule> (`source`)
## Commands
| For | Command | Result here |
## Avoid
- <deprecated or banned thing>: use <what> instead (`source`)
## Do not edit
- `path`: generated from `source`
## Where work lives
- Tickets, code host, branch and commit style
## Not known
- <question>: who or what can answer it
```

Never put passwords, tokens or addresses of private systems in it. Name the setting, not its value.

Show the part above the line in your reply.

## Keeping it right

When asked to refresh, or when the dependency, lock or build files have changed since the commit in the profile (`git diff --stat <id> -- <files>`), read those again and update only what changed. If the profile and the project disagree, the project is right.
