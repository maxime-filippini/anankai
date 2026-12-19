import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";

it("syncs a pinned sparse checkout, verifies offline and preserves local work", () => {
  const root = mkdtempSync(join(tmpdir(), "home-sync-"));
  try {
    // Redirect exactly the fixture URL to a local repository. No network or personal Git config.
    const env = {
      PATH: process.env.PATH,
      HOME: root,
      GIT_CONFIG_GLOBAL: "/dev/null",
      GIT_CONFIG_NOSYSTEM: "1",
      GIT_ALLOW_PROTOCOL: "file",
      GIT_CONFIG_COUNT: "1",
      GIT_CONFIG_KEY_0: "url." + root + "/seed.insteadOf",
      GIT_CONFIG_VALUE_0: "https://github.com/example/demo.git",
    };
    const git = (...args: string[]) =>
      execFileSync("git", args, { cwd: root, env, encoding: "utf8" }).trim();
    git("init", "-q", "seed");
    mkdirSync(join(root, "seed/src"));
    writeFileSync(join(root, "seed/src/demo.ts"), "first");
    git("-C", "seed", "add", ".");
    git(
      "-C",
      "seed",
      "-c",
      "user.name=Test",
      "-c",
      "user.email=test@example.invalid",
      "commit",
      "-qm",
      "fixture",
    );
    const ref = {
      repo: "example/demo",
      commit: git("-C", "seed", "rev-parse", "HEAD"),
      sparse: ["src"],
      files: ["src/demo.ts"],
    };
    mkdirSync(join(root, "references"));
    const save = (pin: typeof ref) =>
      writeFileSync(join(root, "references/repositories.json"), JSON.stringify([pin]));
    save(ref);
    writeFileSync(join(root, "unrelated-index"), "parent index");
    const run = (...args: string[]) =>
      spawnSync(process.execPath, [join(import.meta.dirname, "sync-references.ts"), ...args], {
        cwd: root,
        env: { ...env, GIT_INDEX_FILE: join(root, "unrelated-index") },
        encoding: "utf8",
      });
    expect(run("--check").status).toBe(1);
    const result = run();
    expect(result.status, result.stderr).toBe(0);
    expect(run("--check").status).toBe(0);
    expect(run().status).toBe(0);
    save({ ...ref, commit: "0".repeat(40) });
    expect(run().stderr).toContain("revision");
    save(ref);
    const file = join(root, "upstream/demo/src/demo.ts");
    writeFileSync(file, "local edits");
    expect(run().stderr).toContain("local changes");
    expect(readFileSync(file, "utf8")).toBe("local edits");
    expect(readFileSync(join(root, "unrelated-index"), "utf8")).toBe("parent index");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}, 20000);
