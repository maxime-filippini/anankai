import { Effect, Schema } from "effect";
import { basename } from "node:path";

const path = Schema.String.check(Schema.isPattern(/^[\w][\w.-]*(?:\/[\w][\w.-]*)*$/));
const Pin = Schema.Struct({
  repo: Schema.String.check(Schema.isPattern(/^[\w][\w-]*\/[\w][\w.-]*$/)),
  commit: Schema.String.check(Schema.isPattern(/^[0-9a-f]{40}$/)),
  sparse: Schema.Array(path),
  files: Schema.NonEmptyArray(path),
});
export type Reference = typeof Pin.Type;
const decode = Schema.decodeUnknownEffect(Schema.fromJsonString(Schema.NonEmptyArray(Pin)));
export const readManifest = (json: string) =>
  Effect.gen(function* () {
    const refs = yield* decode(json);
    const names = refs.map((ref) => basename(ref.repo).toLowerCase());
    if (new Set(names).size !== refs.length)
      return yield* Effect.fail(new Error("Duplicate checkout names"));
    return refs;
  });
