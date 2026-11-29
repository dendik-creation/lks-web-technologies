import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

test("daftar arsip hanya mengambil folder dan tautan dari sources", () => {
  const dir = mkdtempSync(join(tmpdir(), "daftar-arsip-"));
  try {
    mkdirSync(join(dir, "sources", "2023", "kabupaten", "kudus"), { recursive: true });
    mkdirSync(join(dir, "2024", "provinsi", "lain"), { recursive: true });
    writeFileSync(join(dir, "README.md"), "<!-- daftar-arsip:start -->\n<!-- daftar-arsip:end -->");
    execFileSync(process.execPath, [fileURLToPath(new URL("./update-archive-list.mjs", import.meta.url))], { cwd: dir });
    const readme = readFileSync(join(dir, "README.md"), "utf8");
    assert.match(readme, /href="sources\/2023\/kabupaten\/kudus\/"/);
    assert.doesNotMatch(readme, /2024/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
