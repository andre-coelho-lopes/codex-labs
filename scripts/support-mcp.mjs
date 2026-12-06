import { readFile } from "node:fs/promises"
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"
import { z } from "zod"

const tickets = JSON.parse(await readFile(new URL("../fixtures/support/tickets.json", import.meta.url), "utf8"))
const server = new McpServer({ name: "codex-labs-support", version: "1.0.0" })
const readOnly = { readOnlyHint: true, destructiveHint: false, openWorldHint: false }

server.registerTool("search_tickets", {
  description: "Busca tickets fictícios por ID, assunto ou palavra-chave.",
  inputSchema: { query: z.string().trim().min(1).max(120) },
  annotations: readOnly,
}, ({ query }) => {
  const term = query.toLocaleLowerCase("pt-BR")
  const matches = tickets.filter((ticket) => JSON.stringify(ticket).toLocaleLowerCase("pt-BR").includes(term))
  return { content: [{ type: "text", text: JSON.stringify(matches) }] }
})

server.registerTool("get_ticket", {
  description: "Lê um ticket fictício pelo identificador.",
  inputSchema: { id: z.string().trim().min(1).max(32) },
  annotations: readOnly,
}, ({ id }) => {
  const ticket = tickets.find((entry) => entry.id === id.toUpperCase())
  if (!ticket) return { isError: true, content: [{ type: "text", text: "Ticket não encontrado." }] }
  return { content: [{ type: "text", text: JSON.stringify(ticket) }] }
})

await server.connect(new StdioServerTransport())
