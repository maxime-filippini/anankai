import { expect, it } from "@effect/vitest";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { distDifferences } from "./check-dist.ts";

it("reports missing, stale and outdated build output", () => {
  const root = mkdtempSync(join(tmpdir(), "anankai-dist-test-"));
  try {
    const committed = join(root, "committed");
    const fresh = join(root, "fresh");
    for (const dir of [committed, fresh]) mkdirSync(join(dir, "rules"), { recursive: true });
    writeFileSync(join(fresh, "plugin.js"), "export default 1;\n");
    writeFileSync(join(committed, "plugin.js"), "export default 1;\n");
    expect(distDifferences(committed, fresh)).toEqual([]);

    writeFileSync(join(fresh, "rules/new.js"), "");
    writeFileSync(join(committed, "rules/old.js"), "");
    writeFileSync(join(committed, "plugin.js"), "export default 2;\n");
    expect(distDifferences(committed, fresh)).toEqual([
      "Missing dist/rules/new.js",
      "Stale dist/rules/old.js",
      "Outdated dist/plugin.js",
    ]);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
