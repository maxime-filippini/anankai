import { expect, it } from "@effect/vitest";
import { Effect } from "effect";
import { readManifest } from "./references.ts";

const pin = {
  repo: "example/demo",
  commit: "a".repeat(40),
  sparse: ["src"],
  files: ["src/file.ts"],
};

it.effect("only accepts unique checkout names, safe paths and full GitHub pins", () =>
  Effect.gen(function* () {
    expect(yield* readManifest(JSON.stringify([pin]))).toEqual([pin]);
    for (const entries of [
      [{ ...pin, commit: "main" }],
      [pin, { ...pin, repo: "other/demo" }],
      [{ ...pin, repo: "example/.." }],
      [{ ...pin, sparse: ["../escape"] }],
      [],
    ]) {
      expect(yield* Effect.flip(readManifest(JSON.stringify(entries)))).toBeInstanceOf(Error);
    }
  }),
);
