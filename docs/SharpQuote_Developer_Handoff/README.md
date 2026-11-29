# SharpQuote Developer Handoff — v0.1

**Approved direction:** High-contrast warm editorial, with light surfaces, dark readable typography, terracotta accents, an orange curved wordmark underline and event photography. This supersedes the earlier gold-heavy palette.

## Contents
- [SharpQuote_Product_Specification.md](SharpQuote_Product_Specification.md) — functional product specification.
- [DEVELOPER_HANDOFF.md](DEVELOPER_HANDOFF.md) — UI design system, responsive behavior, components, states, proposed API, CSV rules, test scenarios and local build order.
- [Design reference](<assets/SharpQuote Event Quote Assistant Dashboard.png>) — approved standalone visual reference (desktop and mobile).
- [Extraction response](examples/extraction_response.json) — synthetic example of structured extraction, including unresolved information.
- [Sample catalogue](examples/sample_catalogue.json) — fictional sample catalogue.

## Starting point
The React frontend foundation and checks are implemented in `../../frontend/`; Phase 0 is complete. SQ-004 (theme tokens, wordmark and focus styles) is VERIFIED following developer acceptance on 29 November 2026. The next unstarted task is SQ-005. Follow [the development plan](../DEVELOPMENT_PLAN.md). Build the frontend against the JSON fixtures before adding the FastAPI backend in Phase 3. Keep all example data fictional. The image is a design reference, not a ready-to-use asset library or functional interface.

## Important distinction
The mockup visually shows 28 November, but the customer's message omits a year. The structured fixture intentionally keeps the normalized date unconfirmed. The functional product specification takes precedence over decorative mockup shortcuts.
