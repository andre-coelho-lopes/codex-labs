import assert from "node:assert/strict"
import test from "node:test"
import { fileURLToPath } from "node:url"
import { Client } from "@modelcontextprotocol/sdk/client/index.js"
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js"

test("lista e consulta tickets fictícios pelo MCP stdio", async (context) => {
  const client = new Client({ name: "codex-labs-test", version: "1.0.0" })
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [fileURLToPath(new URL("../scripts/support-mcp.mjs", import.meta.url))],
  })
  context.after(() => client.close())
  await client.connect(transport)

  const { tools } = await client.listTools()
  assert.deepEqual(tools.map(({ name }) => name).sort(), ["get_ticket", "search_tickets"])
  assert.ok(tools.every(({ annotations }) => annotations?.readOnlyHint && !annotations?.destructiveHint))

  const search = await client.callTool({ name: "search_tickets", arguments: { query: "frete" } })
  assert.match(JSON.stringify(search.content), /LAB-104/)
  const result = await client.callTool({ name: "get_ticket", arguments: { id: "LAB-104" } })
  assert.equal(Boolean(result.isError), false)
  assert.match(JSON.stringify(result.content), /00000000-0000-4000-8000-000000000104/)
  const missing = await client.callTool({ name: "get_ticket", arguments: { id: "INEXISTENTE" } })
  assert.equal(missing.isError, true)
})
