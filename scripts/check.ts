import * as NodeFileSystem from "@effect/platform-node-shared/NodeFileSystem";
import { runMain } from "@effect/platform-node-shared/NodeRuntime";
import { Effect } from "effect";
import { checkGuidance } from "./guidance.ts";

checkGuidance.pipe(
  Effect.flatMap(({ files, skills, pins }) =>
    Effect.logInfo(`Checked ${files} files, ${skills} skills and ${pins} reference pins`),
  ),
  Effect.catch((error) =>
    Effect.sync(() => {
      console.error(error.message);
      process.exitCode = 1;
    }),
  ),
  Effect.provide(NodeFileSystem.layer),
  runMain,
);
