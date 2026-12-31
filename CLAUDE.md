# Liturgia

One long page that walks through the Divine Liturgy of St. John Chrysostom. Scope, voice and
sources are in docs/spec.md.

Before adding or changing UI, read docs/design-guide.md. Style with the tokens in src/tokens.css.
After every change, go through VERIFY.md before calling the work done. Update it when user
flows change.

- The text is in `src/content/`, one file per part of the service. `scripts/build.tsx` renders it
  to static HTML. `src/main.ts` is the only code that runs in the browser.
- Do not change quotations from Hapgood (1906) or the King James Version. Check new ones word for
  word, and check history against a source before writing it.
