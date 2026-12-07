import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const input = JSON.parse(readFileSync(0, "utf8"));
const result = spawnSync(process.execPath, [
  "--test",
  "--test-reporter=tap",
  "tests/quantity.test.ts",
], { cwd: input.cwd, encoding: "utf8", timeout: 10000 });

const ranTests = /^# tests [1-9]\d*$/m.test(result.stdout ?? "");

if (result.status === 0 && ranTests) {
  console.log(JSON.stringify({ systemMessage: "Regressão de quantidade aprovada." }));
} else {
  const details = result.error?.message || [result.stderr, result.stdout].join("").slice(-2000).trim();
  const reason = `Regressão de quantidade pendente. Confira o teste focado.\n${details}`;
  const output = input.stop_hook_active ? { systemMessage: reason } : { decision: "block", reason };
  console.log(JSON.stringify(output));
}
