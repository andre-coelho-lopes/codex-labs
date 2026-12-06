import assert from "node:assert/strict"
import { once } from "node:events"
import { mkdtemp, rm } from "node:fs/promises"
import type { AddressInfo } from "node:net"
import { tmpdir } from "node:os"
import { join } from "node:path"
import type { TestContext } from "node:test"
import { createApi } from "../../apps/api/src/server.ts"

export async function startApi(context: TestContext) {
  const directory = await mkdtemp(join(tmpdir(), "codex-labs-api-"))
  const database = join(directory, "checkout.sqlite")
  const events: Record<string, unknown>[] = []
  const server = createApi({ databasePath: database, log: (event) => events.push(event) })
  context.after(async () => {
    await new Promise<void>((resolve) => {
      server.close(() => resolve())
      server.closeAllConnections()
    })
    await rm(directory, { recursive: true, force: true })
  })
  server.listen(0, "127.0.0.1")
  await once(server, "listening")
  const baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`

  return {
    database,
    events,
    async get(path: string) {
      const response = await fetch(baseUrl + path)
      return { status: response.status, body: await response.json() }
    },
    async order(payload: unknown) {
      const response = await fetch(baseUrl + "/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      assert.equal(response.headers.get("content-type"), "application/json; charset=utf-8")
      return { status: response.status, body: await response.json() }
    },
  }
}
