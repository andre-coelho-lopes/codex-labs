import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import { once } from "node:events"
import { existsSync } from "node:fs"
import { mkdtemp, readFile, realpath, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { createInterface } from "node:readline"
import test from "node:test"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("..", import.meta.url))
const runner = join(root, "scripts", "runner.mjs")

type Ready = {
  event: string
  runId: string
  directory: string
  database: string
  url: string
  apiUrl: string
}

function startRunner(state: string, ...args: string[]) {
  const child = spawn(process.execPath, [runner, ...args], {
    cwd: root,
    env: { ...process.env, CODEX_LABS_STATE_DIR: state },
    stdio: ["ignore", "pipe", "inherit"],
  })
  const exited = once(child, "exit")
  const lines = createInterface({ input: child.stdout })

  const event = new Promise<Ready>((resolve) => {
    lines.on("line", (line) => {
      if (!line.startsWith("{")) return
      const parsed: Ready = JSON.parse(line)
      if (parsed.event === "runner.ready") resolve(parsed)
    })
  })

  return {
    ready: Promise.race([
      event,
      exited.then(([code]) => { throw new Error(`Runner encerrou antes de iniciar (${code}).`) }),
    ]),
    async close() {
      child.kill("SIGTERM")
      await exited
      lines.close()
    },
  }
}

test("cria cópia isolada e retoma arquivos editados e pedidos do mesmo SQLite", { timeout: 15_000 }, async (context) => {
  const state = await mkdtemp(join(tmpdir(), "codex-labs-runner-"))
  const first = startRunner(state, "start", "03")
  let resumed: ReturnType<typeof startRunner> | undefined
  context.after(async () => {
    await Promise.all([first.close(), resumed?.close()])
    await rm(state, { recursive: true, force: true })
  })
  const ready = await first.ready
  assert.notEqual(ready.apiUrl, ready.url)
  assert.equal(await realpath(join(ready.directory, "node_modules")), await realpath(join(root, "node_modules")))

  const source = join("packages", "checkout", "src", "catalog.ts")
  const original = await readFile(join(root, source), "utf8")
  const edited = original.replace("Kit Clássico", "Kit de aula")
  await writeFile(join(ready.directory, source), edited)
  const created = await fetch(ready.apiUrl + "/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items: [{ productId: "kit-classico", quantity: 1 }] }),
  })
  assert.equal(created.status, 201)
  const order = await created.json()
  await first.close()

  resumed = startRunner(state, "resume", ready.runId)
  const reloaded = await resumed.ready
  assert.equal(reloaded.database, ready.database)
  assert.equal(await readFile(join(reloaded.directory, source), "utf8"), edited)
  assert.equal(await readFile(join(root, source), "utf8"), original)
  assert.deepEqual(await (await fetch(reloaded.apiUrl + "/api/orders/" + order.id)).json(), order)
  const catalog = await (await fetch(reloaded.url + "/api/catalog")).json()
  assert.equal(catalog.products.find((product: { id: string }) => product.id === "kit-classico").name, "Kit de aula")
})

test("materializa o defeito de limiar no checkpoint 01", {
  timeout: 15_000,
  skip: existsSync(join(root, ".lab.json")) ? "Executado a partir da base para aplicar a transformação original." : false,
}, async (context) => {
  const state = await mkdtemp(join(tmpdir(), "codex-labs-checkpoint-"))
  const execution = startRunner(state, "start", "01")
  context.after(async () => {
    await execution.close()
    await rm(state, { recursive: true, force: true })
  })
  const ready = await execution.ready
  const response = await fetch(ready.apiUrl + "/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items: [{ productId: "kit-classico", quantity: 1 }] }),
  })
  assert.equal(response.status, 201)
  assert.equal((await response.json()).shippingCents, 1000)
})
