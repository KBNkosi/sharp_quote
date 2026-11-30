# SharpQuote

SharpQuote helps South African event-equipment hire administrators turn WhatsApp/email enquiries into reviewed quotation drafts.

## Current scope

SQ-001–SQ-005 are complete and developer accepted. M-01 is READY FOR DEVELOPER TESTING: fictional example extraction, editable event/equipment details, uncertainty warnings, explicit review, editable/copyable clarification, reviewed CSV download and confirmed reset are implemented. Actual verification evidence is recorded in the development plan; developer acceptance is pending. The accepted header, square outer panel and curved 160px desktop photo are retained, without a demo badge. Sample mode is labelled beside the extraction controls. No live AI, backend, real catalogue matching, stored sessions or external service integration is included.

## Planned capabilities

- **M-02:** Sourced BK reference catalogue, confirmed product matching, deterministic pricing, configurable quotation settings and customer-facing preview/PDF. CSV remains available for internal export.
- **M-03:** Validated live AI extraction.
- **M-04:** Integrated QA, security review and demonstration readiness.

Catalogue matching, pricing and PDF generation are not implemented yet. See the [product specification](docs/SharpQuote_Developer_Handoff/SharpQuote_Product_Specification.md), [catalogue and pricing reference](docs/CATALOGUE_AND_PRICING_REFERENCE.md) and [development plan](docs/DEVELOPMENT_PLAN.md).

## Requirements and local setup

Use Node.js 22.18.0 and npm 10.9.3 for the documented setup. This Node version satisfies the installed Vite, Vitest and jsdom engine requirements.

Run from the repository root:

```powershell
npm --prefix frontend ci
npm --prefix frontend run dev -- --host 127.0.0.1
```

Open the local URL printed by Vite. Stop with Ctrl+C. Keep the development server bound to localhost.

## Production build

```powershell
npm --prefix frontend run build
npm --prefix frontend run preview -- --host 127.0.0.1
```

The build runs TypeScript checking and creates `frontend/dist/`. Preview serves the build locally; it does not deploy it.

## Development checks

ESLint, a separate TypeScript check, and Vitest component tests are configured. Run these commands from the repository root:

```powershell
npm --prefix frontend run lint
npm --prefix frontend run typecheck
npm --prefix frontend run test
npm --prefix frontend run test:tooling
npm --prefix frontend run test:e2e
npm --prefix frontend run build
```

For watch mode, run `npm --prefix frontend run test:watch`. The unit tests cover workflow rules, sample extraction and safe CSV generation; Testing Library checks the connected UI. `npm --prefix frontend run test -- --maxWorkers=1` limits Vitest worker count on slower machines.

Browser tests use pinned `@playwright/test@1.65.1`. After `npm ci`, install its matching Chromium browser once:

```powershell
cd frontend
npm exec -- playwright install chromium
cd ..
npm --prefix frontend run test:e2e
```

Playwright starts a dedicated localhost server on port 5176 and stops it after the run. Keep that port free. It runs Chromium desktop and mobile-emulation workflows; the required width sweep runs once. Test screenshots/traces and downloads are generated under ignored test output directories. Mobile emulation does not replace testing a physical device.

## Local sample workflow

1. Start the app using the local setup command and select a fictional example. Selection fills the textarea; it does not extract automatically.
2. Click **Extract sample enquiry**. Sample mode recognises only the three supplied messages (ignoring surrounding whitespace and line-ending differences). Unsupported input gets an explanation, not a canned result. Empty and over-10,000-character input is rejected without truncating it.
3. In **Enquiry review**, expand **Edit item N** to correct equipment. Five compact item summaries appear per page, with only one editor open. Pages preserve edits; all items are included in review/export. Warning links open the affected item/page. Desktop review content scrolls within a capped body, while its review confirmation remains outside; mobile uses normal page scrolling. Optional logistics/guest details start collapsed unless supplied or explicitly relevant.
   For Fourways, the date lacks a year, chair style and tent quantity/size need clarification, and guest count stays unknown without automatically becoming a question. Missing address, delivery and collection dates are optional unless explicit logistics requirements make them relevant. Full dates use YYYY-MM-DD; counts must be nonnegative whole numbers or blank. Source wording remains available separately from corrections. Review/export confirms captured enquiry information, not an order or booking.
4. Open the clarification list as needed; its links navigate to the affected item/page. Check **I have reviewed all … requested items and the enquiry details**. Valid but unresolved relevant fields may remain blank and flagged. Any edit to captured values clears review; changing pages does not. Changing item identity clears its old sample SKU suggestion; no new catalogue match is invented. Review/export does not create an order or booking.
5. Edit/copy the clarification reply. Questions are generated only for relevant omissions. Changes to enquiry details retain a customised reply and mark it potentially outdated. Regeneration asks before replacing your edits. Clipboard failure shows manual-copy instructions. Nothing is sent automatically.
6. Export the reviewed CSV. It repeats event metadata per item and uses corrected values. The handoff columns retain their order; appended `event_date_raw`, `tent_size` and `item_description` columns preserve unconfirmed date wording, explicit tent dimensions and corrected descriptions separately from `raw_item_text`. Unresolved fields are listed. CSV quotes delimiters/newlines and neutralises formula-leading text, including after leading whitespace. The browser reports that download was started; it cannot confirm that a user saved or opened the file.
7. Reset or load another example. Confirmation protects current work; cancel keeps it. Refreshing the page clears the session because data is held only in memory. Use fictional data only.

For developer acceptance: change Fourways chairs from 50 to 45, leave tent quantity blank, review and download. Verify those values in the CSV. Change another extracted value and verify export is disabled until reviewed again. Try unsupported/oversized input and cancel a reset. Check the page at 1440, 834, 390 and 320px and navigate its controls by keyboard.

TypeScript is kept on the 5.9 release line for compatibility with the configured typescript-eslint peer requirements. Use the project lockfile with `npm ci`; do not bypass peer checks with `--force` or `--legacy-peer-deps`.

Stop the Vite development server before running `npm ci` on Windows, because a running server can lock native dependencies during reinstallation.

### Temporary lint dependency override

`frontend/package.json` overrides only the `minimatch` dependency of `@typescript-eslint/typescript-estree@8.72.2` to version `11.0.8`. This addresses [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249). It crosses the consumer's declared major-version range and is supported here by targeted compatibility checks, rather than an upstream compatibility guarantee.

`npm --prefix frontend run test:tooling` verifies the parser resolves the reviewed version, checks file-pattern matching, and exercises the parser's project-service allowlist and rejection paths. Run it alongside the standard checks whenever the lint dependencies change.

Reassess the override when upgrading typescript-eslint. Remove it once the upstream dependency range and resolved lockfile use a patched minimatch release, then update/remove the override-specific version assertion, perform a clean `npm ci`, and rerun all checks and `npm audit`. The version-scoped override will not apply automatically to a newer parser release.

### Dependency review — 30 November 2026

The full dependency audit on 30 November 2026 reported zero findings across production and development dependencies. Playwright 1.65.1 provides browser-testing tools. All three minimatch compatibility checks passed.

Keep the development server bound to localhost. Re-run `npm audit` when dependencies change, and do not apply major-version downgrades without a compatibility review.

## Styling foundation

Tailwind CSS is integrated through `@tailwindcss/vite`. Semantic colour, font, spacing and radius tokens live in `frontend/src/index.css`; use utilities such as `bg-background`, `text-foreground`, `bg-primary` and `text-primary-foreground` instead of repeating colour literals.

The primary action colour is `#B74424`, paired with white text. The brand accent is `#C65B35`. Orange `#F07819` is reserved for the decorative wordmark underline. Typography uses local system fonts and makes no external font requests.

`frontend/src/components/BrandWordmark.tsx` owns the accessible text and decorative SVG underline. Global `:focus-visible` styles and the existing skip-to-content link provide keyboard access to the main content. `AppHeader.tsx` presents the wordmark and product description; `IntroHero.tsx` contains the page's main heading and supporting text. The enquiry, review and clarification components share semantic field and button styles from `index.css`.

### Event photograph (SQ-005)

`frontend/src/assets/event-hire.png` is an original AI-generated image created with the built-in image-generation tool on 29 November 2026. It is stored locally, rendered as a decorative image with empty alternative text and hidden on smaller screens. The supplied interface mockup was not used as the photo asset. No external image service or runtime request is required.


## References

- [AI development rules](docs/AI_DEVELOPMENT_RULES.md)
- [Development plan](docs/DEVELOPMENT_PLAN.md)
- [Catalogue and pricing reference](docs/CATALOGUE_AND_PRICING_REFERENCE.md)
- [Product specification](docs/SharpQuote_Developer_Handoff/SharpQuote_Product_Specification.md)
- [Developer handoff](docs/SharpQuote_Developer_Handoff/DEVELOPER_HANDOFF.md)

`docs/SharpQuote_Developer_Handoff/` is the canonical product reference folder. It contains the Markdown specification, developer handoff, design reference and fictional JSON examples.

## Git hygiene

The root `.gitignore` excludes dependencies, build/test output, Python environments, logs and local environment files while allowing `.env.example`. Never put secrets in frontend environment variables: values used by frontend code may be shipped to the browser. Do not commit real customer enquiries.

The root `.gitattributes` normalizes source and documentation to LF line endings and treats PNG artwork as binary.
