import { randomUUID } from "node:crypto"
import { once } from "node:events"
import { cpSync, existsSync, lstatSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs"
import { basename, dirname, join, resolve, sep } from "node:path"
import { pathToFileURL } from "node:url"
import { createServer } from "vite"

const root = resolve(import.meta.dirname, "..")
const state = resolve(process.env.CODEX_LABS_STATE_DIR || join(root, ".labs"))
const copyPaths = [
  "apps", "packages", "scripts", "checkpoints", "fixtures", "docs", "tests",
  "package.json", "pnpm-lock.yaml", "pnpm-workspace.yaml", "tsconfig.json", "components.json",
  "AGENTS.md", "README.md", ".gitignore",
]
const ignored = new Set(["node_modules", "dist", ".labs", ".git"])
const hostname = "127.0.0.1"
const runIdFormat = /^\d{2}-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/

function writeEvent(event) {
  console.log(JSON.stringify(event))
}

function materialize(checkpointId) {
  if (!/^\d{2}$/.test(checkpointId || "")) throw new Error("Informe o número do laboratório, de 01 a 11.")
  const checkpointPath = join(root, "checkpoints", checkpointId + ".json")
  if (!existsSync(checkpointPath)) throw new Error(`Laboratório ${checkpointId} não encontrado.`)
  const checkpoint = JSON.parse(readFileSync(checkpointPath, "utf8"))
  const runId = `${checkpointId}-${randomUUID()}`
  const directory = join(state, "runs", runId)
  mkdirSync(dirname(directory), { recursive: true })
  mkdirSync(directory, { mode: 0o700 })

  try {
    for (const path of copyPaths) {
      const source = join(root, path)
      if (!existsSync(source)) continue
      cpSync(source, join(directory, path), {
        recursive: true,
        errorOnExist: true,
        force: false,
        filter: (entry) => !ignored.has(basename(entry)) && !lstatSync(entry).isSymbolicLink(),
      })
    }

    for (const { file, before, after } of checkpoint.changes) {
      const path = resolve(directory, file)
      if (!path.startsWith(directory + sep) || !existsSync(path)) {
        throw new Error(`Arquivo inválido no checkpoint ${checkpointId}: ${file}.`)
      }
      const source = readFileSync(path, "utf8")
      if (!before || source.split(before).length !== 2) {
        throw new Error(`Marcação ausente ou duplicada no checkpoint ${checkpointId}: ${file}.`)
      }
      writeFileSync(path, source.replace(before, () => after))
    }

    symlinkSync(join(root, "node_modules"), join(directory, "node_modules"), "junction")
    const manifest = { runId, checkpointId, label: checkpoint.label, seedOrder: checkpoint.seedOrder }
    writeFileSync(join(directory, ".lab.json"), JSON.stringify(manifest, null, 2) + "\n", { flag: "wx" })
    return { directory, ...manifest }
  } catch (error) {
    rmSync(directory, { recursive: true, force: true })
    throw error
  }
}

function resume(runId) {
  if (!runIdFormat.test(runId || "")) throw new Error("Informe o ID completo que foi exibido ao iniciar o laboratório.")
  const directory = join(state, "runs", runId)
  const manifestPath = join(directory, ".lab.json")
  if (!existsSync(manifestPath)) throw new Error(`Execução ${runId} não encontrada em ${state}.`)
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"))
  if (manifest.runId !== runId) throw new Error(`Manifesto inválido para a execução ${runId}.`)
  return { directory, ...manifest }
}

async function serve({ directory, runId, checkpointId, label, seedOrder }) {
  const runtime = runId ? join(directory, ".labs") : join(state, "dev")
  mkdirSync(runtime, { recursive: true, mode: 0o700 })
  const database = join(runtime, "checkout.sqlite")
  const apiModule = pathToFileURL(join(directory, "apps/api/src/server.ts")).href
  const { createApi } = await import(apiModule)
  const api = createApi({ databasePath: database, log: writeEvent, seedOrder })
  let web
  let closing

  function close() {
    closing ??= Promise.allSettled([
      web?.close(),
      new Promise((resolveClose) => {
        api.close(() => resolveClose())
        api.closeAllConnections()
      }),
    ])
    return closing
  }

  try {
    api.listen(0, hostname)
    await once(api, "listening")
    const apiUrl = `http://${hostname}:${api.address().port}`
    web = await createServer({
      configFile: join(directory, "apps/web/vite.config.ts"),
      cacheDir: join(runtime, "vite"),
      server: {
        host: hostname,
        port: 0,
        strictPort: true,
        fs: { allow: [directory, root] },
        proxy: { "/api": { target: apiUrl } },
      },
    })
    await web.listen()
    const webAddress = web.httpServer.address()
    const url = `http://${hostname}:${webAddress.port}`
    for (const signal of ["SIGINT", "SIGTERM"]) process.once(signal, () => void close())
    writeEvent({ event: "runner.ready", runId, checkpointId, label, directory, database, url, apiUrl })
  } catch (error) {
    await close()
    throw error
  }
}

async function main() {
  const [command, argument, ...rest] = process.argv.slice(2)
  if (rest.length) throw new Error("Argumentos extras. Use dev, start <01–11> ou resume <id>.")
  if (command === "dev" && !argument) return serve({ directory: root })
  if (command === "start") return serve(materialize(argument))
  if (command === "resume") return serve(resume(argument))
  throw new Error("Use pnpm dev, pnpm lab start <01–11> ou pnpm lab resume <id>.")
}

await main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})
