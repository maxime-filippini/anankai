import { Effect } from "effect";
import { execFileSync } from "node:child_process";
import { lstatSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync } from "node:fs";
import { basename, join } from "node:path";
import { readManifest, type Reference } from "./references.ts";

function git(cwd: string, ...args: string[]) {
  // A calling Git hook may have exported the parent checkout's index and object paths.
  const env: NodeJS.ProcessEnv = {
    ...process.env,
    GIT_TERMINAL_PROMPT: "0",
    GIT_LFS_SKIP_SMUDGE: "1",
  };
  for (const key of [
    "GIT_DIR",
    "GIT_WORK_TREE",
    "GIT_COMMON_DIR",
    "GIT_INDEX_FILE",
    "GIT_OBJECT_DIRECTORY",
    "GIT_ALTERNATE_OBJECT_DIRECTORIES",
    "GIT_NAMESPACE",
    "GIT_SHALLOW_FILE",
  ])
    delete env[key];
  return execFileSync(
    "git",
    ["-c", "core.hooksPath=/dev/null", "-c", "core.fsmonitor=false", ...args],
    {
      cwd,
      encoding: "utf8",
      env,
      stdio: ["ignore", "pipe", "inherit"],
    },
  ).trim();
}

function verify(dir: string, url: string, ref: Reference) {
  if (!lstatSync(dir).isDirectory() || !lstatSync(join(dir, ".git")).isDirectory())
    throw new Error("Expected independent Git directory");
  if (git(dir, "config", "--get", "remote.origin.url") !== url)
    throw new Error("Unexpected origin");
  if (git(dir, "status", "--porcelain")) throw new Error("Found local changes");
  if (git(dir, "rev-parse", "HEAD") !== ref.commit) throw new Error("Different revision");
  for (const path of ref.files) {
    if (!lstatSync(join(dir, path), { throwIfNoEntry: false })?.isFile())
      throw new Error("Missing reference file " + path);
  }
}

function sync(ref: Reference, checkOnly: boolean) {
  const url = "https://github.com/" + ref.repo + ".git";
  const dir = join("upstream", basename(ref.repo));
  if (lstatSync(dir, { throwIfNoEntry: false })) return verify(dir, url, ref);
  if (checkOnly) throw new Error("Missing checkout. Run pnpm references:sync");
  // Install only after verifying the exact pin. Never reset, pull, or clean an existing checkout.
  const temp = mkdtempSync("upstream/.sync-");
  try {
    git(temp, "init", "-q");
    git(temp, "remote", "add", "origin", url);
    git(
      temp,
      "fetch",
      "--quiet",
      "--depth=1",
      "--filter=blob:none",
      "--no-tags",
      "--no-recurse-submodules",
      "origin",
      ref.commit,
    );
    if (ref.sparse.length) git(temp, "sparse-checkout", "set", "--cone", ...ref.sparse);
    git(temp, "checkout", "--quiet", "--no-recurse-submodules", "--detach", ref.commit);
    verify(temp, url, ref);
    renameSync(temp, dir);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

const program = Effect.gen(function* () {
  const args = process.argv.slice(2);
  if (args.length && (args.length !== 1 || args[0] !== "--check"))
    return yield* Effect.fail(new Error("Expected only --check or no arguments"));
  const manifest = yield* Effect.try(() => readFileSync("references/repositories.json", "utf8"));
  const refs = yield* readManifest(manifest);
  yield* Effect.try(() => {
    if (!args.length) mkdirSync("upstream", { recursive: true });
    if (!lstatSync("upstream").isDirectory())
      throw new Error("Expected a local upstream/ directory");
  });
  for (const ref of refs) {
    yield* Effect.try({
      try: () => sync(ref, args.length === 1),
      catch: (cause) => new Error(ref.repo + " — " + String(cause)),
    });
    yield* Effect.logInfo(ref.repo + " " + ref.commit.slice(0, 12));
  }
});
Effect.runSync(
  program.pipe(
    Effect.catch((error) =>
      Effect.sync(() => {
        console.error(error.message);
        process.exitCode = 1;
      }),
    ),
  ),
);
