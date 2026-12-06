import assert from "node:assert/strict"
import { DatabaseSync } from "node:sqlite"
import test from "node:test"
import { startApi } from "./helpers/api.ts"

test("rejeita quantidade inválida antes de persistir", async (context) => {
  const api = await startApi(context)
  const quantities = [0, 0.5, -1, null, "1", 100]
  const responses = await Promise.all(quantities.map((quantity) =>
    api.order({ items: [{ productId: "kit-classico", quantity }] }),
  ))

  assert.deepEqual(responses.map((response) => response.status), quantities.map(() => 400))
  assert.deepEqual(responses.map((response) => response.body.error.code), quantities.map(() => "QUANTITY_INVALID"))

  const database = new DatabaseSync(api.database, { readOnly: true })
  try {
    assert.equal(database.prepare("SELECT count(*) AS count FROM orders").get()?.count, 0)
  } finally {
    database.close()
  }
})
