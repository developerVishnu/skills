// Run with: node --test plugin/
import { test } from "node:test"
import assert from "node:assert/strict"
import { Ledger, MARK, isTestRun, risk } from "./core.js"

test("recognises test runs", () => {
  for (const c of ["npm test", "python run_tests.py", "cd app && pytest -q", "./gradlew test", "go test ./...", "npx vitest run", "python -m unittest", "mvn verify", "pytest 2>&1 | tail -5"]) assert.ok(isTestRun(c), c)
  for (const c of ["cat tests/a.py", "git diff tests", "ls test", "grep -r test .", "node server.js", "git checkout -b test"]) assert.ok(!isTestRun(c), c)
})

test("stops what cannot be undone", () => {
  for (const c of [
    "git push", "git -C app push origin main", "cd a && git push --force", "git reset --hard HEAD~1", "git clean -fdx", "git branch -D x", "git checkout -- .", "git restore .", "git stash drop",
    "rm -rf /", "rm -rf .", "rm -r -f ~", "rm -fr *", "npm publish", "gh pr merge 3", "terraform destroy", "kubectl delete pod x", 'psql -c "DROP TABLE users"', "sudo git push",
  ]) assert.ok(risk(c), c)
  for (const c of ["git status", "git commit -m 'push it'", "git reset file", "git checkout -b x", "git restore --staged .", "rm -rf build", "rm a.txt", "npm test", "npm run build", "git stash", "git branch -d x", "echo git push", "terraform plan", "kubectl get pods"]) assert.equal(risk(c), undefined, c)
})

test("allowing pushes still stops a forced one", () => {
  const o = { push: "allow" }
  assert.equal(risk("git push -u origin x", o), undefined)
  for (const c of ["git push -f", "git push --force-with-lease", "git push origin +main", "git push origin :old", "git push origin --delete x"]) assert.ok(risk(c, o), c)
})

const world = () => {
  const w = { id: "a", files: [] }
  return { w, ledger: new Ledger(".", async () => ({ id: w.id, files: [...w.files] })) }
}

test("says nothing when no code changed", async () => {
  const { ledger } = world()
  await ledger.asked("s", "where is it?")
  assert.equal(await ledger.finish("s"), undefined)
})

test("sends back once, with the request and the state of the tests", async () => {
  const { w, ledger } = world()
  await ledger.asked("s", "fix it")
  await ledger.ran("s", "npm test", 0)
  Object.assign(w, { id: "b", files: ["x.js"] })
  const text = await ledger.finish("s")
  assert.ok(text.startsWith(MARK) && text.includes("fix it") && text.includes("changed after the last test run") && text.includes("x.js"))
  await ledger.asked("s", text)
  assert.equal(await ledger.finish("s"), undefined)
})

test("tells passed, failed and unknown apart", async () => {
  for (const [exit, want] of [[0, "passed"], [1, "failed"], [undefined, "unknown"]]) {
    const { w, ledger } = world()
    await ledger.asked("s", "fix it")
    w.id = "b"
    await ledger.ran("s", "npm test", exit)
    assert.equal((await ledger.state("s")).tests, want)
  }
})

test("stays silent outside Git", async () => {
  const ledger = new Ledger(".", async () => undefined)
  await ledger.asked("s", "fix it")
  assert.equal(await ledger.finish("s"), undefined)
})

test("a stopped request is not checked, the next one is", async () => {
  const { w, ledger } = world()
  await ledger.asked("s", "fix it")
  w.id = "b"
  ledger.skip("s")
  assert.equal(await ledger.finish("s"), undefined)
  await ledger.asked("s", "and this")
  w.id = "c"
  assert.ok(await ledger.finish("s"))
})
