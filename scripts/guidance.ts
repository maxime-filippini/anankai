import { Effect, FileSystem } from "effect";
import { posix } from "node:path";
import { readManifest, type Reference } from "./references.ts";

// This repository uses inline Markdown links, unique heading slugs and plain skill frontmatter.
function hasHeading(markdown: string, fragment: string) {
  return [...markdown.matchAll(/^#{1,6} (.+)$/gm)].some(
    ([, heading]) =>
      heading
        ?.toLowerCase()
        .replace(/[^\p{L}\p{N}\s_-]/gu, "")
        .replaceAll(" ", "-") === fragment,
  );
}

export function validateGuidance(docs: ReadonlyMap<string, string>, refs: readonly Reference[]) {
  const issues: string[] = [];
  const root = docs.get("AGENTS.md") ?? "";
  if (!root.trim()) issues.push("Missing AGENTS.md");
  if (docs.get("CLAUDE.md")?.trim() !== "@AGENTS.md")
    issues.push("CLAUDE.md must import @AGENTS.md");
  const expectedRows = refs.map(({ repo, commit }) => {
    const url = `https://github.com/${repo}`;
    return `| [${repo}](${url}) | \`upstream/${posix.basename(repo)}\` | [${commit.slice(0, 12)}](${url}/tree/${commit}) |`;
  });
  const listedRows = (docs.get("references/README.md") ?? "")
    .split("\n")
    .filter((line) => line.startsWith("|") && line.includes("`upstream/"));
  if (listedRows.join("\n") !== expectedRows.join("\n"))
    issues.push(
      "Update the pinned rows in references/README.md to match the manifest\n" +
        expectedRows.join("\n"),
    );
  const sources = new Set(
    refs.flatMap((ref) =>
      ref.files.map(
        (file) => "https://github.com/" + ref.repo + "/blob/" + ref.commit + "/" + file,
      ),
    ),
  );
  const missingSources = new Set(sources);
  const entryLinks = new Set<string>();
  for (const [path, content] of docs) {
    for (const [, target] of content.matchAll(/\]\(([^)]+)\)/g)) {
      if (!target) continue;
      const [relative = "", fragment] = target.split("#");
      if (relative.startsWith("https://")) {
        if (path.startsWith("references/") && relative.includes("/blob/")) {
          if (!sources.has(relative)) issues.push(path + " has an unpinned reference " + target);
          missingSources.delete(relative);
        }
        continue;
      }
      const dest = relative ? posix.join(posix.dirname(path), relative) : path;
      if (path === "AGENTS.md") entryLinks.add(dest);
      const body = docs.get(dest);
      if (body === undefined || (fragment && !hasHeading(body, fragment)))
        issues.push(path + " has a broken link to " + target);
    }
  }
  for (const source of missingSources) issues.push("Missing reference note for " + source);
  for (const [path, content] of docs) {
    if (!path.startsWith(".agents/skills/")) continue;
    const name = path.split("/")[2];
    const header = /^---\nname: ([a-z0-9]+(?:-[a-z0-9]+)*)\ndescription: ([^\n]+)\n---\n\s*\S/.exec(
      content,
    );
    if (
      !header ||
      header[1] !== name ||
      header[2]?.includes(": ") ||
      path !== ".agents/skills/" + name + "/SKILL.md"
    )
      issues.push(path + " has invalid skill path or frontmatter");
    if (!entryLinks.has(path)) issues.push(path + " unreachable from AGENTS.md");
  }
  return issues;
}

const rootFiles = [
  "README.md",
  "AGENTS.md",
  "CLAUDE.md",
  "NOTICE.md",
  "references/repositories.json",
];
const markdownDirs = [".github", "docs", "references", "templates"];

// Reads the guidance tree from the working directory through the FileSystem service.
export const checkGuidance = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const read = (path: string) =>
    fs.readFileString(path).pipe(Effect.map((text) => text.replaceAll("\r\n", "\n")));
  const refs = yield* readManifest(yield* read("references/repositories.json"));
  const skills = yield* fs.readDirectory(".agents/skills");
  const linked = (yield* fs.realPath(".claude/skills")) === (yield* fs.realPath(".agents/skills"));
  if (!skills.length || !linked)
    return yield* Effect.fail(new Error("Missing shared skill directory or broken Claude symlink"));
  const docs = new Map<string, string>();
  for (const skill of skills) {
    const path = ".agents/skills/" + skill + "/SKILL.md";
    docs.set(path, yield* read(path));
  }
  for (const path of rootFiles) docs.set(path, yield* read(path));
  for (const dir of markdownDirs) {
    for (const file of yield* fs.readDirectory(dir, { recursive: true })) {
      if (!file.endsWith(".md")) continue;
      const path = dir + "/" + file.replaceAll("\\", "/");
      docs.set(path, yield* read(path));
    }
  }
  const issues = validateGuidance(docs, refs);
  if (issues.length) return yield* Effect.fail(new Error(issues.join("\n")));
  return { files: docs.size, skills: skills.length, pins: refs.length };
});
