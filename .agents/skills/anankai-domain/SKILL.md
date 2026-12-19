---
name: anankai-domain
description: Model new behavior, sharpen terminology or decide what states and transitions a feature allows, expressed in typed code and tests.
---

# Discover the model in code

1. Read the existing domain exports and behavior tests, then trace one real use case to its callers. Identify ambiguous nouns, identities, units, ownership, time and changes of state. [Architecture](../../../docs/architecture.md) sets the boundaries.
2. Explore counterexamples. If two members mark the same item bought, is the second call a retry or a second purchase? If someone shares a summary, can a later edit disclose a private note? Research facts yourself. Ask only about unresolved user decisions, grouped by what can be settled now. Give a recommendation with each question.
3. Express agreed vocabulary in named types, schemas and operations. Represent incompatible states separately. Put the invariant where it can be enforced. Use [Effect conventions](../../../docs/effect.md) and separate storage and transport encodings.
4. Follow [TDD](../../../docs/testing.md) with one observable example at a time. Demonstrate the allowed result, rejection and preserved state. Keep infrastructure out of the model. Use TSDoc for hidden assumptions only.
5. Read the public domain package and tests without the transport. If they cannot explain the business rule, improve the names, types or examples. Never require a parallel glossary.
