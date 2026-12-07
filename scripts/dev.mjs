import { once } from "node:events"
import { mkdirSync } from "node:fs"
import { resolve } from "node:path"
import { createServer } from "vite"
import { createApi } from "../apps/api/src/server.ts"

const root = resolve(import.meta.dirname, "..")
const data = resolve(root, ".data")
const host = "127.0.0.1"

function reportError(error) {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
}

async function serve() {
  mkdirSync(data, { recursive: true, mode: 0o700 })
  const api = createApi({
    databasePath: resolve(data, "checkout.sqlite"),
    seedOrder: {
      "id": "00000000-0000-4000-8000-000000000104",
      "input": {
        "items": [
          {
            "productId": "kit-completo",
            "quantity": 1
          }
        ],
        "couponCode": "TREINO30"
      }
    },
    log: (event) => console.log(JSON.stringify(event)),
  })
  let web
  let closing

  function close() {
    closing ??= Promise.allSettled([
      web?.close(),
      new Promise((resolveClose, reject) => {
        api.close((error) => {
          if (error && error.code !== "ERR_SERVER_NOT_RUNNING") reject(error)
          else resolveClose()
        })
        api.closeAllConnections()
      }),
    ]).then((results) => {
      for (const result of results) {
        if (result.status === "rejected") reportError(result.reason)
      }
    })
    return closing
  }

  try {
    api.listen(0, host)
    await once(api, "listening")
    web = await createServer({
      configFile: resolve(root, "apps/web/vite.config.ts"),
      server: {
        host,
        port: 5173,
        proxy: { "/api": { target: `http://${host}:${api.address().port}` } },
      },
    })
    await web.listen()
    for (const signal of ["SIGINT", "SIGTERM"]) process.once(signal, () => void close())
    console.log(`Checkout: http://${host}:${web.httpServer.address().port}`)
  } catch (error) {
    await close()
    throw error
  }
}

await serve().catch(reportError)
