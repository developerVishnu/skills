// One plugin for OpenCode 1 (1.18.29 or newer, calls server) and OpenCode 2 (calls setup).
import { readFileSync, readdirSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { Ledger, receipt, risk } from "./core.js"

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const SKILLS = path.join(ROOT, "skills")

function read(file) {
  const [, head, body] = readFileSync(file, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  const get = (key) => head.match(new RegExp(`^${key}:\\s*(.*)$`, "m"))?.[1]
  return { name: get("name"), description: get("description"), body: body.trim() }
}

const skills = () =>
  readdirSync(SKILLS).map((dir) => {
    const file = path.join(SKILLS, dir, "SKILL.md")
    return { file, ...read(file) }
  })
const checker = () => read(path.join(ROOT, "agents", "trustme-checker.md"))

const words = (parts) => (parts ?? []).filter((p) => p.type === "text" && !p.synthetic).map((p) => p.text).join("\n").trim()

/** A mistake in this plugin must never stop the person's work. */
const safe = (run) => async (...args) => {
  try {
    return await run(...args)
  } catch (error) {
    if (process.env.TRUSTME_DEBUG) console.error("trustme:", error)
  }
}

async function setup(ctx) {
  const options = ctx.options ?? {}
  const ledger = new Ledger(ctx.location.directory)
  const isMain = async (sessionID) => !(await ctx.session.get({ sessionID })).parentID

  await ctx.skill.transform((editor) => {
    for (const s of skills()) if (!editor.get(s.name)) editor.add({ id: s.name, name: s.name, description: s.description, path: s.file, content: s.body })
  })
  await ctx.agent.transform((editor) => {
    const { name, description, body } = checker()
    editor.update(name, (agent) => {
      agent.description = description
      agent.mode = "subagent"
      agent.system = body
      agent.permissions.push({ action: "edit", resource: "*", effect: "deny" }, { action: "subagent", resource: "*", effect: "deny" })
    })
  })
  if (options.guard !== false) await ctx.permission.hook("evaluate", (event) => {
    if (event.action !== "shell" || event.effect !== "allow") return
    const why = event.resources.map((r) => risk(r, options)).find(Boolean)
    if (why) Object.assign(event, { effect: "ask", message: `trustme: this ${why}.` })
  })
  if (options.check === false) return

  await ctx.session.hook("prompt", safe((event) => ledger.asked(event.sessionID, event.prompt.text)))
  await ctx.tool.hook("execute.after", safe(async (event) => {
    if (event.tool !== "shell" || event.status !== "completed") return
    await ledger.ran(event.sessionID, event.input?.command, event.result?.metadata?.exit)
  }))
  await ctx.session.hook("experimental.idle", safe(async (event) => {
    if (event.background.length || !(await isMain(event.sessionID))) return
    const text = await ledger.finish(event.sessionID)
    if (text) return void (await ctx.session.synthetic({ sessionID: event.sessionID, text, description: "trustme: one check before stopping" }))
  }))
}

// Version 1 permission rules. A later rule wins, so rules the person wrote for the same words are left alone.
const FORCED = ["git push *--force*", "git push -f*", "git push * -f*", "git push *--delete*", "git push *--mirror*", "git push * +*", "git push * :*"]
const PLAIN = ["git reset *--hard*", "git clean *-*f*", "git branch *-D*", "git checkout .", "git checkout -- .", "git restore .", "git stash drop*", "git stash clear*", "npm publish*", "pnpm publish*", "yarn publish*", "bun publish*", "cargo publish*", "gh pr merge*", "gh release *", "gh repo delete*", "docker push*", "terraform apply*", "terraform destroy*", "kubectl apply*", "kubectl delete*", "helm install*", "helm upgrade*", "helm uninstall*"]
const rules = (options) => [...(options.push === "allow" ? [] : ["git push*"]), ...FORCED, ...PLAIN]

const matches = (rule, text) => new RegExp("^" + rule.split("*").map((p) => p.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join(".*") + "$", "s").test(text)

/** True when every risky part of the command is covered by a rule, so OpenCode asks by itself. */
const asksFor = (command, options) =>
  command.split(/&&|\|\||;|\n|\|/).map((p) => p.trim()).filter((p) => risk(p, options)).every((p) => rules(options).some((r) => matches(r, p)))

function addRules(config, options) {
  const old = config.permission
  const permission = typeof old === "string" ? { "*": old } : { ...old }
  const bash = typeof permission.bash === "string" ? { "*": permission.bash } : { ...permission.bash }
  for (const rule of rules(options)) if (!(rule in bash)) bash[rule] = "ask"
  config.permission = { ...permission, bash }
}

async function server({ client, directory }, options = {}) {
  const ledger = new Ledger(directory)
  const using = new Map()
  const isMain = async (id) => !(await client.session.get({ path: { id } })).data?.parentID
  const hooks = {
    config: safe(async (config) => {
      config.skills = { ...config.skills, paths: [...(config.skills?.paths ?? []), SKILLS] }
      const { name, description, body } = checker()
      if (options.guard !== false) addRules(config, options)
      config.agent = { ...config.agent, [name]: { description, mode: "subagent", prompt: body, permission: { edit: "deny", task: "deny" }, ...config.agent?.[name] } }
    }),
    // Version 1 cannot turn a running command into a question. The rules above ask for the plain form, the rest is stopped here.
    "tool.execute.before": async (input, output) => {
      if (options.guard === false || input.tool !== "bash") return
      const command = String(output.args?.command ?? "")
      const why = risk(command, options)
      if (why && !asksFor(command, options)) throw new Error(`trustme: this ${why}, so it was not run. If the person wants it, run it alone and in its plain form, for example \`git push origin main\`. OpenCode will then ask them.`)
    },
  }
  if (options.check === false) return hooks
  return {
    ...hooks,
    "chat.message": safe((input, output) => {
      const { agent, model } = output.message
      using.set(input.sessionID, { agent, model })
      return ledger.asked(input.sessionID, words(output.parts))
    }),
    "tool.execute.after": safe(async (input, output) => {
      if (input.tool === "bash") await ledger.ran(input.sessionID, input.args?.command, output.metadata?.exit)
    }),
    event: safe(async ({ event }) => {
      const id = event.properties?.sessionID
      // Stopped by the person or by an error: the check must not start the work again.
      if (event.type === "session.error" && id) return ledger.skip(id)
      if (event.type !== "session.idle") return
      if (!(await isMain(id))) return
      const text = await ledger.finish(id)
      if (text) await client.session.promptAsync({ path: { id }, body: { ...using.get(id), parts: [{ type: "text", text }] } })
      else {
        const state = await ledger.state(id)
        if (state?.changed) await client.tui.showToast({ body: { message: receipt(state), variant: state.tests === "passed" ? "success" : "warning" } })
      }
    }),
  }
}

export default { id: "trustme", setup, server }
