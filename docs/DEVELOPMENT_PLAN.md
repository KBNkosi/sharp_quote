# SharpQuote — Incremental Development Plan

**Version:** 0.1  
**Date:** 15 November 2026  
**Status:** Phase 0 complete and approved — SQ-004 in review  
**Source of truth:** [Product specification](SharpQuote_Developer_Handoff/SharpQuote_Product_Specification.md) (functional scope); [developer handoff](SharpQuote_Developer_Handoff/DEVELOPER_HANDOFF.md) (interactions and proposed architecture); [latest approved high-contrast warm-editorial mockup](<SharpQuote_Developer_Handoff/assets/SharpQuote Event Quote Assistant Dashboard.png>) (visual direction, superseding the earlier gold-heavy palette).

## 1. Objective and boundaries

Deliver a **single-page, responsive demo MVP** for South African event-equipment rental administrators: paste an enquiry, extract explicitly stated event and equipment details, review/edit them, flag uncertainty, prepare a customer clarification message, and export a **human-reviewed** CSV. A usable 60–90-second demonstration is the target, not a full rental-management system.

**Out of scope:** WhatsApp integration, automatic messaging, live inventory/pricing, invoices or final quotations, payments, authentication, database, CRM, multi-tenant SaaS, Google Sheets integration and deployment automation. No production customer data in demo fixtures.

**Process:** Implement one numbered task at a time. AI proposes a plan; developer approves; AI writes tests and code; developer inspects the diff and actual test results; only then commit. Never mark a task complete merely because code was generated.

## 2. Status conventions

`Not started` → `In progress` → `Review` → `Complete` (or `Blocked`). Record test commands/results, review date and commit reference for completed tasks. A task is **Complete** only when its acceptance checks pass and the developer approves the changes.

## 3. Phases and tasks

### Phase 0 — Foundation
**Goal:** A minimal, reproducible local development environment.  
**Depends on:** Product specification and design reference available locally.  
**Excludes:** Feature UI, AI provider integration, backend endpoints.

| ID | Task | Acceptance evidence | Status |
|---|---|---|---|
| SQ-001 | Inspect references; propose directory layout, package choices and commands; seek approval | Written plan approved by developer on 2026-11-16; no file changes before approval | Complete |
| SQ-002 | Initialize React + TypeScript + Vite frontend and Git hygiene | Local startup, HTTP checks, TypeScript/production build and Git exclusions verified; developer approved completion on 2026-11-16 | Complete |
| SQ-003 | Configure ESLint, TypeScript checking, Vitest + Testing Library; add smoke test | Clean install, lint, type checking, 1 component test, 3 tooling compatibility tests and build passed; audit reports 0 vulnerabilities; developer approved completion on 2026-11-16 | Complete |

**Gate:** Clean install/start, lint, type-check and test; initial Git checkpoint reviewed.

**Phase 0 gate evidence:** SQ-001–SQ-003 approved. Local startup verified in SQ-002; clean installation, lint, type checking, component/tooling tests and production build verified in SQ-003. Developer authorized the initial foundation commit on 2026-11-16. Commit reference: `537fba7` — `Initialize SharpQuote foundation and development tooling`.

**Reference location (2026-11-18):** `docs/SharpQuote_Developer_Handoff/` is the canonical handoff folder. Earlier progress entries describe the reference layout at the time of approval; their mentions of a root handoff folder are historical.

### Phase 1 — Responsive interface shell
**Goal:** Implement the latest **high-contrast** warm-editorial design with static placeholders.  
**Depends on:** Phase 0.  
**Excludes:** Working extraction and backend.

| ID | Task | Acceptance evidence | Status |
|---|---|---|---|
| SQ-004 | Create theme tokens, typography, accessible focus styles and brand wordmark with orange curved underline | Visual inspection; readable text and control contrast | Review |
| SQ-005 | Implement header, hero and event-photo accent with a properly licensed/original image | Desktop layout matches selected direction without copying mockup as background | Not started |
| SQ-006 | Implement enquiry, review and clarification sections with static fictional content | Sections present; semantic headings and controls | Not started |
| SQ-007 | Make layout responsive at 1440, 834, 390 and 320px | No horizontal page overflow; touch targets usable; mobile sections accessible | Not started |
| SQ-008 | Add component and basic accessibility checks | Automated tests plus manual keyboard/mobile review | Not started |

**Gate:** Screenshot comparison against **revised high-contrast** reference. Do not revert to all-gold surfaces. The mockup is a design reference, not a code asset.

### Phase 2 — Deterministic, editable mock workflow
**Goal:** A complete end-to-end workflow with predictable local fixtures, **without live AI**.  
**Depends on:** Phase 1.

| ID | Task | Acceptance evidence | Status |
|---|---|---|---|
| SQ-009 | Add controlled enquiry input, nonempty/length validation and explicit sample-mode affordance | Empty/oversized input handled; text preserved | Not started |
| SQ-010 | Load deterministic fictional extraction fixture; implement idle/loading/success/error states | Retry works; no pretend live-AI claims | Not started |
| SQ-011 | Implement editable event details and equipment rows, retaining original wording | Changes reflected in review state; blank distinct from zero | Not started |
| SQ-012 | Implement uncertainty warnings and explicit review confirmation | Unknown year/quantity/variant flagged; edits invalidate prior review | Not started |
| SQ-013 | Generate/edit/copy clarification message without sending | Clipboard success/failure feedback; text remains editable | Not started |
| SQ-014 | Implement reviewed CSV export and safe reset confirmation | Corrected values exported; review required; formula injection/quoting tests pass | Not started |
| SQ-015 | Add browser-level happy-path and failure-path tests | Paste → fixture → edit → review → copy/export passes on desktop and mobile | Not started |

**Gate:** Demonstrate the entire workflow offline with fictional data. The sample enquiry contains **50 Tiffany chairs, 5 round tables and a stretch tent** in Fourways on **28 November** on grass. **Do not confirm the year, guest count, Tiffany style or tent size** without user input. Unresolved values remain visible and may be exported only after explicit review.

### Phase 3 — Validated extraction backend
**Goal:** Introduce a narrow, secure extraction API and integrate it with the existing workflow.  
**Depends on:** Phase 2.  
**Excludes:** Catalogue matching beyond fixture behaviour.

| ID | Task | Acceptance evidence | Status |
|---|---|---|---|
| SQ-016 | Set up minimal FastAPI backend, Pydantic request/response schemas and pytest | Schema tests and local API startup pass | Not started |
| SQ-017 | Implement `POST /api/extract` with raw text and explicit reference date; initially deterministic stub | Invalid/empty/oversized inputs rejected safely | Not started |
| SQ-018 | Add a selected AI provider behind a replaceable adapter with server-side secrets | Structured output validated; credentials absent from frontend/repo | Not started |
| SQ-019 | Normalize extracted facts and preserve uncertainty/source wording | Missing values remain missing; partial/relative dates unconfirmed | Not started |
| SQ-020 | Connect frontend to API with timeout, retry and recoverable errors | Network/invalid-model-output failures do not erase input or fabricate result | Not started |
| SQ-021 | Add adversarial and regression fixtures | Prompt-injection text treated as data; malformed JSON fails closed | Not started |

**Gate:** All AI responses validated before use. No raw customer messages logged by default; use fictional/authorized inputs only. No API keys in browser bundles.

### Phase 4 — Catalogue matching
**Goal:** Match extracted equipment to a small fictional local catalogue without false certainty.  
**Depends on:** Phase 3.

| ID | Task | Acceptance evidence | Status |
|---|---|---|---|
| SQ-022 | Define fictional catalogue entries with SKU, category and variants | Schema and fixtures reviewed | Not started |
| SQ-023 | Implement `GET /api/catalogue` or equivalent local read path | Contract tests pass; no prices or stock claims | Not started |
| SQ-024 | Suggest matches with `matched`, `needs_confirmation`, `unmatched` states | Ambiguous Tiffany style and unknown tent size not auto-confirmed | Not started |
| SQ-025 | Add user confirmation/correction of match and regression tests | Only reviewed choice becomes confirmed SKU; export uses edited choice | Not started |

**Gate:** No forced match, invented SKU, stock availability, price or delivery fee.

### Phase 5 — QA, security and sales-demo readiness
**Goal:** Verify the complete MVP and prepare a credible demonstration.  
**Depends on:** Phases 0–4.

| ID | Task | Acceptance evidence | Status |
|---|---|---|---|
| SQ-026 | Run full unit/integration/browser regression suite and responsive/keyboard audit | Results documented; blockers fixed | Not started |
| SQ-027 | Review dependencies, API input limits, CORS, secrets, logging, CSV formula injection and error handling | Findings and fixes documented; no critical unresolved issues | Not started |
| SQ-028 | Test 3–5 fictional enquiry scenarios including ambiguity and malformed responses | Expected results and unresolved fields verified | Not started |
| SQ-029 | Prepare 60–90-second walkthrough and outreach-ready demo | Demo does not claim validated time savings or live pricing | Not started |

**Gate:** Developer signs off on tested behaviour, security checks, demo claims and known limitations. Production deployment, if later desired, needs a separate privacy/hosting/security review.

## 4. Universal definition of done (each task)

- [ ] Scope and affected files approved before implementation.
- [ ] Tests/acceptance checks defined (prefer tests first for behaviour).
- [ ] Small, reviewable diff; no unrelated refactors or unapproved dependencies.
- [ ] Relevant tests, lint and type checks actually run; commands and outcomes recorded.
- [ ] Security and privacy implications considered; no secrets or real customer data committed.
- [ ] Manual visual/keyboard check when UI changes.
- [ ] Developer reviews diff and explicitly approves commit.
- [ ] Status, test evidence, outstanding risks and commit reference recorded below.

## 5. Progress log

| Date | Task | Status | Tests run / outcome | Review / commit | Notes |
|---|---|---|---|---|---|
| 2026-11-15 | Planning baseline | Complete | Documentation only; no code/tests executed | — | Development not started |
| 2026-11-16 | SQ-001 | Complete | Reference/workspace inspection and local tool-version checks only; no application tests, lint or build run | Developer approved plan in chat; no commit | Approved frontend/ React + TypeScript + Vite layout, npm lockfile, ESLint and Vitest/Testing Library tooling, Git hygiene and acceptance checks. Use root handoff Markdown specification; retain duplicate reference folders. SQ-002 remains Not started. |
| 2026-11-16 | SQ-002 | Complete | `npm install` in frontend passed (0 reported vulnerabilities); `npm --prefix frontend run build` passed including TypeScript checks; `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort` started; `curl.exe --fail --silent --show-error` requests to `/` and `/src/App.tsx` passed; `git check-ignore` confirmed exclusions and tracking exceptions. No automated tests or lint run (SQ-003). | Developer reviewed and approved completion in chat; no commit | React/TypeScript/Vite scaffold, minimal SharpQuote page, npm lockfile, strict TypeScript settings, root README and Git exclusions added; Git initialized on main. Initial install-path and sandbox errors resolved. No secrets, customer data or service integrations added. SQ-003 remains Not started. |
| 2026-11-16 | SQ-003 | Complete | In frontend: `npm ci --include=dev`, `npm run lint`, `npm run typecheck`, `npm run test` (1 passed), `npm run test:tooling` (3 passed), `npm run build`, `npm audit --json` (0 findings), and `npm ls minimatch` all passed. | Developer approved completion and initial commit in chat; reference: `537fba7` — `Initialize SharpQuote foundation and development tooling` (also checkpoints SQ-001 and SQ-002). | ESLint 10 configured; TypeScript 5.9 retained for parser compatibility. Scoped minimatch 11.0.8 override removes the vulnerable nested copy; compatibility checks and removal conditions documented. Initial missing-executable, Windows file-lock, stale-resolution and test-cleanup issues resolved. No UI changes in SQ-003. SQ-004 remains Not started. |
| 2026-11-29 | SQ-004 | Review | From the repo root: `npm --prefix frontend run lint`, `npm --prefix frontend run typecheck`, `npm --prefix frontend run test` (2 passed), `npm --prefix frontend run test:tooling` (3 passed), and `npm --prefix frontend audit --json` (0 findings). Production build and visual or keyboard inspection were not run. | Developer requested the status update and commit in chat. Visual acceptance is still outstanding, so the task stays in Review. | Theme tokens, system-font typography, focus-visible styles, skip link and brand wordmark are in the frontend. Tailwind CSS is added through `@tailwindcss/vite`. Header, hero, photography and workflow panels remain SQ-005 onward. |

## 6. Decisions requiring approval when reached

- AI provider/model and operational budget (Phase 3).
- Exact input-length limit, timeouts and rate controls (Phases 2–3).
- Client-side vs server-generated CSV (Phase 2); whichever is chosen must pass CSV-injection tests.
- Licensed/original event photograph and font licensing (Phase 1).
- Hosting and use of any real client messages (outside demo scope).

## 7. First task to issue to IDE AI

> **SQ-001 — Plan only.** Read the product specification, developer handoff, latest high-contrast mockup and `AI_DEVELOPMENT_RULES.md`. Inspect the workspace. Propose a minimal React/TypeScript/Vite layout, Git hygiene, test tooling, commands, files to create and acceptance checks. **Do not write code or install packages until I approve.**
