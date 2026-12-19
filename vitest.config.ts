import { defineConfig } from "vitest/config";

export default defineConfig({
  test: { include: ["scripts/*.test.ts", "oxlint/**/*.test.ts"], exclude: ["upstream/**"] },
});
