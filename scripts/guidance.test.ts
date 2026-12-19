import { expect, it } from "@effect/vitest";
import { Effect, FileSystem, PlatformError } from "effect";
import { checkGuidance, validateGuidance } from "./guidance.ts";

const file = ".agents/skills/anankai-review/SKILL.md";
const docs = new Map([
  ["AGENTS.md", "[review](" + file + ")"],
  ["CLAUDE.md", "@AGENTS.md\n"],
  [
    file,
    "---\nname: anankai-review\ndescription: Check work before handoff.\n---\n\n[verification](../../../docs/test.md#local-checks)",
  ],
  ["docs/test.md", "## Local checks\n"],
]);

it("checks links, fragments and skill discovery from the actual entry point", () => {
  expect(validateGuidance(docs, [])).toEqual([]);
  const broken = new Map(docs);
  broken.set("docs/test.md", "## Other heading\n[missing](other.md)");
  broken.set("AGENTS.md", "[escape](../secret)");
  broken.set(file, docs.get(file)?.replace("name: anankai-review", "name: other") ?? "");
  const report = validateGuidance(broken, []).join("\n");
  expect(report).toContain("other.md");
  expect(report).toMatch(/#local-checks/);
  expect(report).toMatch(/frontmatter/);
  expect(report).toMatch(/unreachable/);
  expect(report).toMatch(/secret/);
});

it("detects source links left pointing at a superseded reference", () => {
  const ref = {
    repo: "example/demo",
    commit: "b".repeat(40),
    sparse: [],
    files: ["src/demo.ts"] as const,
  };
  const pinned = new Map(docs);
  pinned.set(
    "references/demo.md",
    "[source](https://github.com/example/demo/blob/" + "a".repeat(40) + "/src/demo.ts)",
  );
  expect(validateGuidance(pinned, [ref]).join("\n")).toContain("unpinned reference");
});

it("keeps the upstream checkout list in sync with the manifest, even on a fresh machine", () => {
  const ref = {
    repo: "example/demo",
    commit: "a".repeat(40),
    sparse: [],
    files: ["src/demo.ts"] as const,
  };
  const registry = new Map(docs);
  registry.set(
    "references/demo.md",
    `[source](https://github.com/example/demo/blob/${ref.commit}/src/demo.ts)`,
  );
  const row = `| [example/demo](https://github.com/example/demo) | \`upstream/demo\` | [aaaaaaaaaaaa](https://github.com/example/demo/tree/${ref.commit}) |`;
  registry.set("references/README.md", row);
  expect(validateGuidance(registry, [ref])).toEqual([]);

  for (const outdated of [
    "",
    row.replace("upstream/demo", "upstream/old"),
    row.replace(ref.commit, "main"),
    row + "\n" + row,
  ]) {
    registry.set("references/README.md", outdated);
    expect(validateGuidance(registry, [ref]).join("\n")).toContain("references/README.md");
  }
});

const commit = "c".repeat(40);
const tree = new Map<string, string>([
  ["AGENTS.md", "[review](" + file + ")\r\n"],
  ["CLAUDE.md", "@AGENTS.md\r\n"],
  ["README.md", ""],
  ["NOTICE.md", ""],
  [file, (docs.get(file) ?? "").replaceAll("\n", "\r\n")],
  ["docs/test.md", "## Local checks\n"],
  [
    "references/README.md",
    `| [example/demo](https://github.com/example/demo) | \`upstream/demo\` | [cccccccccccc](https://github.com/example/demo/tree/${commit}) |`,
  ],
  [
    "references/repositories.json",
    JSON.stringify([{ repo: "example/demo", commit, sparse: [], files: ["src/demo.ts"] }]),
  ],
  [
    "references/notes/demo.md",
    `[source](https://github.com/example/demo/blob/${commit}/src/demo.ts)`,
  ],
]);

// An in-memory working directory; `.claude/skills` resolves to `.agents/skills` unless `symlink` says otherwise.
const memoryFs = (files: ReadonlyMap<string, string>, symlink = ".agents/skills") =>
  FileSystem.layerNoop({
    readFileString: (path) => {
      const text = files.get(path);
      return text === undefined
        ? Effect.fail(
            PlatformError.systemError({
              _tag: "NotFound",
              module: "FileSystem",
              method: "readFileString",
              pathOrDescriptor: path,
            }),
          )
        : Effect.succeed(text);
    },
    readDirectory: (dir, options) =>
      Effect.succeed([
        ...new Set(
          [...files.keys()]
            .filter((path) => path.startsWith(dir + "/"))
            .map((path) => path.slice(dir.length + 1))
            .map((path) => (options?.recursive ? path : (path.split("/")[0] ?? path))),
        ),
      ]),
    realPath: (path) => Effect.succeed(path === ".claude/skills" ? symlink : path),
  });

it.effect("reads skills, root files and nested Markdown from the working directory", () =>
  Effect.gen(function* () {
    expect(yield* checkGuidance.pipe(Effect.provide(memoryFs(tree)))).toEqual({
      files: 9,
      skills: 1,
      pins: 1,
    });
    const nested = new Map([...tree, ["templates/app/notes.md", "[gone](missing.md)"]]);
    const error = yield* Effect.flip(checkGuidance.pipe(Effect.provide(memoryFs(nested))));
    expect(error.message).toContain("templates/app/notes.md has a broken link to missing.md");
  }),
);

it.effect("refuses a missing skill directory or a Claude link to somewhere else", () =>
  Effect.gen(function* () {
    const withoutSkills = new Map([...tree].filter(([path]) => !path.startsWith(".agents/")));
    for (const layer of [memoryFs(withoutSkills), memoryFs(tree, ".claude/skills")]) {
      const error = yield* Effect.flip(checkGuidance.pipe(Effect.provide(layer)));
      expect(error.message).toMatch(/broken Claude symlink/);
    }
  }),
);
