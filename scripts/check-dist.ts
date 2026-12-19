import { Effect } from "effect";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Lists every file below a directory with paths relative to it.
function listFiles(dir: string) {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name).slice(dir.length + 1))
    .toSorted();
}

// Builds the lint plugins into a temporary directory and compares the result with dist/.
export function distDifferences(committed: string, fresh: string) {
  const expected = listFiles(fresh);
  const actual = listFiles(committed);
  const issues = [
    ...expected.filter((path) => !actual.includes(path)).map((path) => "Missing dist/" + path),
    ...actual.filter((path) => !expected.includes(path)).map((path) => "Stale dist/" + path),
  ];
  for (const path of expected.filter((path) => actual.includes(path))) {
    if (!readFileSync(join(fresh, path)).equals(readFileSync(join(committed, path))))
      issues.push("Outdated dist/" + path);
  }
  return issues;
}

const program = Effect.acquireUseRelease(
  Effect.sync(() => mkdtempSync(join(tmpdir(), "anankai-dist-"))),
  (out) =>
    Effect.gen(function* () {
      yield* Effect.try(() =>
        execFileSync("tsc", ["-p", "tsconfig.build.json", "--outDir", out], { stdio: "inherit" }),
      );
      const issues = distDifferences("dist", out);
      if (issues.length)
        return yield* Effect.fail(
          new Error(issues.join("\n") + "\nRun pnpm build and commit dist/"),
        );
      yield* Effect.logInfo("dist/ matches a fresh build");
    }),
  (out) => Effect.sync(() => rmSync(out, { recursive: true, force: true })),
);

if (import.meta.main)
  Effect.runPromise(
    program.pipe(
      Effect.catch((error) =>
        Effect.sync(() => {
          console.error(error.message);
          process.exitCode = 1;
        }),
      ),
    ),
  );
