# Web interfaces

Keep initial products headless. Add a web interface only when commissioned. Build phone-first responsive web apps with [Effect UI](https://ui.effect.website/) and its headless kit. Verify the pinned preview version before adopting components. Prefer semantic CSS custom properties, scoped CSS and small layout utilities. Support light and dark modes. Each product records its own languages, locale defaults and branding.

- Put common actions within comfortable reach. Use clear labels, forgiving targets, keyboard access, visible focus, meaningful contrast, reduced motion and understandable validation. Test a narrow phone and a desktop browser. Keep accessibility built into shared primitives.
- Write source and guidance in English. Separate strings from code from the first UI, support plurals and long translations, and let each member choose a language when several are supported.
- Preserve date-only semantics. Use locale-aware formatting and test decimal separators, time changes and week boundaries.
- Show empty, loading, failure, stale and success states. Explain what will be shared before consent. Prefer correction and undo over punitive progress tracking. Keep reminders configurable.
- Stay online-first. Avoid persistent sensitive caches, public static rendering of private pages and analytics by default. A deliberate export needs a clear owner and device storage warning.
