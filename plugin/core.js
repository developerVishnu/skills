// What the plugin knows and decides. No OpenCode code in here, so it can be tested on its own.
import { execFile } from "node:child_process"
import { createHash } from "node:crypto"

export const MARK = "[trustme check]"

const TEST = /(^|[\s/\\:"'._-])(tests?|spec|pytest|unittest|jest|vitest|mocha|ava|rspec|phpunit|pest|junit|ctest|tox|nox|playwright|cypress|runtests|run_tests|check|verify)([\s/\\:"'._-]|$)/i
const NOT_A_RUN = /^\s*(cat|less|head|tail|ls|dir|find|grep|rg|git|sed|awk|echo|cd|mkdir|cp|mv|rm|touch|wc|type|get-content)\b/i

/** True for a command that runs tests or checks. Looks at each part of "a && b" on its own. */
export function isTestRun(command) {
  return String(command)
    .split(/&&|\|\||;|\n/)
    .some((part) => {
      const run = part.split("|")[0]
      return TEST.test(run) && !NOT_A_RUN.test(run)
    })
}

const has = (words, ...flags) => flags.some((f) => words.includes(f))

/** Says why a command should not run without a yes, or returns undefined. */
export function risk(command, options = {}) {
  const text = String(command)
  for (const part of text.split(/&&|\|\||;|\n|\|/)) {
    const words = part.trim().split(/\s+/).map((w) => w.replace(/^["']|["']$/g, ""))
    while (/^(\w+=.*|sudo|env|command|npx|time)$/.test(words[0] ?? "")) words.shift()
    let [tool = "", ...rest] = words
    tool = tool.replace(/^.*[\\/]/, "").replace(/\.(exe|cmd)$/i, "").toLowerCase()
    if (tool === "git") {
      while (rest[0]?.startsWith("-")) rest.splice(0, /^(-C|-c)$/.test(rest[0]) ? 2 : 1)
      const [action, ...args] = rest
      if (action === "push") {
        if (args.some((a) => /^(--force|--mirror|--delete|--prune)/.test(a) || /^-\w*[fd]/.test(a) || /^[+:]./.test(a))) return "overwrites or deletes work on the server"
        if (options.push !== "allow") return "sends work to the server"
      }
      if (action === "reset" && has(args, "--hard")) return "throws away uncommitted work"
      if (action === "clean" && args.some((a) => /^-\w*f|^--force/.test(a))) return "deletes files that are not in Git"
      if (action === "branch" && has(args, "-D")) return "deletes a branch that may not be merged"
      if ((action === "checkout" || action === "restore") && has(args, ".", "./", ":/") && !has(args, "--staged", "-S")) return "throws away uncommitted work"
      if (action === "stash" && has(args, "drop", "clear")) return "deletes stashed work"
    }
    if (tool === "rm" && args_recursive(rest) && rest.some((a) => /^(\/|~|\.|\*|\.\/?\*|\.\.|\$HOME|[a-z]:[\\/]?)\/?$/i.test(a))) return "deletes a whole folder tree"
    if (/^(npm|pnpm|yarn|bun|cargo|gem|twine|poetry|dotnet|mvn|gradle|gradlew)$/.test(tool) && rest.some((a) => /^(publish|upload|deploy|push|release)$/.test(a))) return "publishes or deploys"
    if (tool === "gh" && ((rest[0] === "pr" && rest[1] === "merge") || (rest[0] === "release" && /^(create|delete|edit)$/.test(rest[1])) || (rest[0] === "repo" && rest[1] === "delete"))) return "merges, releases or deletes on GitHub"
    if (tool === "docker" && rest[0] === "push") return "publishes an image"
    if (/^(terraform|tofu|pulumi)$/.test(tool) && /^(apply|destroy|up)$/.test(rest[0])) return "changes real infrastructure"
    if (tool === "kubectl" && /^(apply|delete|replace|drain|scale)$/.test(rest[0])) return "changes a running cluster"
    if (tool === "helm" && /^(install|upgrade|uninstall|rollback)$/.test(rest[0])) return "changes a running cluster"
  }
  if (/\b(drop\s+(table|database|schema)|truncate\s+table)\b/i.test(text) && /\b(psql|mysql|mariadb|sqlite3|sqlcmd|mongosh?|sqlplus)\b/i.test(text)) return "deletes data"
}

function args_recursive(args) {
  return args.some((a) => /^-\w*r/i.test(a) || a === "--recursive")
}

function git(cwd, args) {
  return new Promise((resolve) =>
    execFile("git", args, { cwd, timeout: 15000, maxBuffer: 64 * 1024 * 1024, windowsHide: true }, (error, out) => resolve(error ? undefined : out)),
  )
}

/** Which files differ from the last commit, and a fingerprint of their content. Undefined outside Git. */
export async function snapshot(cwd) {
  const [head, diff, names, fresh] = await Promise.all([
    git(cwd, ["rev-parse", "HEAD"]),
    git(cwd, ["diff", "HEAD", "--no-ext-diff"]),
    git(cwd, ["diff", "HEAD", "--name-only"]),
    git(cwd, ["ls-files", "--others", "--exclude-standard"]),
  ])
  if (head === undefined || diff === undefined || fresh === undefined) return
  const added = fresh.split("\n").filter((f) => f && !f.startsWith(".work/"))
  const hashes = added.length && added.length <= 500 ? await git(cwd, ["hash-object", "--", ...added]) : String(added.length)
  return {
    id: createHash("sha1").update([head, diff, added.join("\n"), hashes ?? ""].join("\0")).digest("hex"),
    head: head.trim(),
    files: [...names.split("\n").filter(Boolean), ...added],
  }
}

/** Remembers, per session, what was asked, what really ran and what the code looked like then. */
export class Ledger {
  constructor(cwd, look = snapshot) {
    this.cwd = cwd
    this.look = look
    this.sessions = new Map()
  }

  async asked(id, text) {
    if (!text || text.startsWith(MARK)) return
    const old = this.sessions.get(id)
    const before = await this.look(this.cwd)
    this.sessions.set(id, { request: text, earlier: old ? [...old.earlier, old.request].slice(-3) : [], before, runs: [], checked: false })
  }

  async ran(id, command, exit) {
    const s = this.sessions.get(id)
    if (!s || typeof command !== "string" || !isTestRun(command)) return
    s.runs.push({ command: command.trim().replace(/\s+/g, " ").slice(0, 200), exit, code: (await this.look(this.cwd))?.id })
  }

  /** No check for the current request. */
  skip(id) {
    const s = this.sessions.get(id)
    if (s) s.checked = true
  }

  async state(id) {
    const s = this.sessions.get(id)
    if (!s) return
    const now = await this.look(this.cwd)
    if (!now || !s.before) return
    const last = s.runs.at(-1)
    const tests = !last ? "none" : last.code !== now.id ? "stale" : last.exit === 0 ? "passed" : last.exit == null ? "unknown" : "failed"
    const known = new Set(s.before.files)
    return { changed: now.id !== s.before.id, files: now.files, earlier: now.files.filter((f) => known.has(f)), last, tests, session: s }
  }

  /** The message that sends the AI back once, or undefined when it may stop. */
  async finish(id) {
    const state = await this.state(id)
    if (!state?.changed || state.session.checked) return
    state.session.checked = true
    return message(state)
  }
}

const TESTS = {
  none: () => "No test ran since the request.",
  stale: (r) => `The code changed after the last test run (\`${r.command}\`).`,
  failed: (r) => `The last test run failed with exit code ${r.exit} (\`${r.command}\`).`,
  unknown: (r) => `The result of the last test run is not known (\`${r.command}\`).`,
  passed: (r) => `Tests passed on this exact code (\`${r.command}\`).`,
}

const list = (files) => files.slice(0, 15).join(", ") + (files.length > 15 ? ` and ${files.length - 15} more` : "")

export function message(state) {
  const request = state.session.request.length > 4000 ? state.session.request.slice(0, 4000) + " …" : state.session.request
  return `${MARK} One check before you stop. It comes from a program, not from the person.

Recorded: ${TESTS[state.tests](state.last)}
Changed files: ${list(state.files)}${state.earlier.length ? `\nAlready changed before this request: ${list(state.earlier)}` : ""}

The request, again:
"""
${request}
"""

1. Which case that its words cover does not work yet? Look first at what your own report calls open, a leak, a limit, not proven or not done. Then search the project for the siblings of what you changed: other places that do the same, and other kinds of the same thing. List them, and try each one the words cover. Close every gap now. If there are several ways, that is not a question for the person: take the smallest one that meets the request and say which.
2. Which doubt could you test here, for example with a large amount of data? Test it now and fix what breaks.
3. Which change does no part of the request need? Take it back.
4. If the tests did not pass on this exact code, run the ones for what you changed.

Ask the person only if the request itself is wrong, or if its words allow two different results. Then give your final report again, complete, because the person reads only the last message. Say what this check changed, or nothing if it changed nothing.`
}

/** What the person sees. Built from what was recorded, not from what the AI says. */
export function receipt(state) {
  return `trustme receipt: ${state.files.length} file${state.files.length === 1 ? "" : "s"} changed. ${TESTS[state.tests](state.last)}`
}
