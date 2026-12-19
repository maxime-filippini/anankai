import { definePlugin } from "@oxlint/plugins";
import { noChainedTypeAssertionsRule } from "./rules/no-chained-type-assertions.js";
import { noConditionalEmptyObjectSpreadRule } from "./rules/no-conditional-empty-object-spread.js";
import { noKnownValueWideningRule } from "./rules/no-known-value-widening.js";
import { noObjectParametersRule } from "./rules/no-object-parameters.js";
import { noRecordTypeRule } from "./rules/no-record-type.js";
import { noRuntimeTypeofRule } from "./rules/no-runtime-typeof.js";
import { noUnknownParametersRule } from "./rules/no-unknown-parameters.js";
import { noUnknownTypeAliasesRule } from "./rules/no-unknown-type-aliases.js";
import { noWidenThenAssertRule } from "./rules/no-widen-then-assert.js";
/** Generic Oxlint rules that reject low-evidence and low-signal implementation patterns. */
const antiSlopPlugin = definePlugin({
    meta: { name: "anti-slop" },
    rules: {
        "no-chained-type-assertions": noChainedTypeAssertionsRule,
        "no-conditional-empty-object-spread": noConditionalEmptyObjectSpreadRule,
        "no-known-value-widening": noKnownValueWideningRule,
        "no-object-parameters": noObjectParametersRule,
        "no-record-type": noRecordTypeRule,
        "no-runtime-typeof": noRuntimeTypeofRule,
        "no-unknown-parameters": noUnknownParametersRule,
        "no-unknown-type-aliases": noUnknownTypeAliasesRule,
        "no-widen-then-assert": noWidenThenAssertRule,
    },
});
export default antiSlopPlugin;
