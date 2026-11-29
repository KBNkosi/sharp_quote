# SharpQuote — Incremental Development Plan


**Version:** 0.3
**Date:** 29 November 2026
**Conduct and testing rules:** `AI_DEVELOPMENT_RULES.md` (v0.5). This plan does not restate them.
**Source of truth:** [Product specification](SharpQuote_Developer_Handoff/SharpQuote_Product_Specification.md) (functional scope); [developer handoff](SharpQuote_Developer_Handoff/DEVELOPER_HANDOFF.md) (interactions and proposed architecture); [latest approved high-contrast warm-editorial mockup](<SharpQuote_Developer_Handoff/assets/SharpQuote Event Quote Assistant Dashboard.png>) (visual direction, superseding the earlier gold-heavy palette).


## Current state

*Updated by the AI at READY FOR DEVELOPER TESTING, BLOCKED and VERIFIED, and after an authorized commit.*

- **Last VERIFIED:** SQ-005 — developer accepted the implementation after visual review on 2026-11-29. Phase 0 remains complete.
- **Current task:** SQ-005 — VERIFIED on branch `sq-005-header-hero`. Header, hero and local original event photograph are implemented without a demo badge. Accepted layout uses square outer panel corners, a curved inner photo edge and a 160px desktop photo. The existing skip link is unchanged.
- **Next action:** Propose SQ-006 when the developer authorizes further work. SQ-006 remains NOT STARTED.
- **Dependency status:** The latest recorded full audit on 2026-11-29 reported zero findings, superseding the earlier Picomatch finding. No audit was rerun for this documentation update.
- **Commit:** SQ-004 implementation: `22ea52b`; acceptance and workflow documentation: `672d31b` (pushed). Developer authorized committing and pushing SQ-005; see Git history for `Implement SQ-005 header, hero and event photo`.

Do not restart SQ-004 or repeat previously completed verification solely because the development documentation has been updated.

Inspect the relevant implementation and existing evidence before reconciling the task status.

Do not begin SQ-006 until SQ-005 has been accepted and the developer authorizes further work.


## 1. Objective and boundaries

Deliver a **single-page, responsive demo MVP** for South African event-equipment rental administrators: paste an enquiry, extract explicitly stated event and equipment details, review/edit them, flag uncertainty, prepare a customer clarification message, and export a **human-reviewed** CSV. A usable 60–90-second demonstration is the target, not a full rental-management system.

**Out of scope:** WhatsApp integration, automatic messaging, live inventory/pricing, invoices or final quotations, payments, authentication, database, CRM, multi-tenant SaaS, Google Sheets integration and deployment automation. No production customer data in demo fixtures.

**Process:** Implement one numbered task at a time. AI proposes a plan; developer approves; AI writes tests and code; developer inspects the diff and actual test results; only then commit. Never mark a task complete merely because code was generated.

## 2. Status conventions
- **Level (1–4):** The expected verification scope defined in Rules Section 5. Agree on the specific REQUIRED checks before implementation. The level is not permission to execute every available check.
- **Acceptance evidence:** What must be demonstrated before the developer can accept the task. The AI may not change the acceptance criteria without approval.
- **Verification ownership:** Each task owns verification of its assigned behaviour. Do not prematurely execute checks assigned to later tasks unless a specific regression risk justifies doing so and the developer approves.
- **Implementation approval:** Authorization to implement the proposed task.
- **Implementation acceptance:** Explicit developer acceptance after the applicable hands-on verification.
- **Commit authorization:** Separate authorization to commit accepted changes. A commit is not a prerequisite for VERIFIED status.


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


| ID | Level | Task | Acceptance evidence | Status |
|---|---|---|---|---|
| SQ-004 | 1 | Theme tokens, typography, focus styles, brand wordmark with curved orange underline. Needs D-1. | Semantic theme tokens centralized; Tailwind styling applied correctly; primary button colour supports WCAG AA contrast with white text; focus styling defined and visible on affected interactive elements where present; wordmark follows the approved mockup; font configuration does not require external font requests. Verify only the styling foundation and affected elements. | VERIFIED |
| SQ-005 | 2 | Header, hero and event-photo accent. Needs D-2. | Desktop layout follows the approved visual direction; photo is licensed or original and stored locally; mockup image is not used as a background. | VERIFIED |
| SQ-006 | 2 | Enquiry, review and clarification sections with static fictional content | Required sections present; semantic headings and labelled controls; layout follows the approved visual direction. | NOT STARTED |
| SQ-007 | 2 | Responsive layout at 1440, 834, 390 and 320 px | No horizontal page overflow; touch targets usable; mobile sections reachable. This task owns responsive layout verification across the specified widths. | NOT STARTED |
| SQ-008 | 2 | Component tests and keyboard/focus verification for the completed shell | Relevant component tests pass; existing interactive controls are reachable by keyboard with visible focus. Reuse applicable existing test evidence where unchanged. Full accessibility audit remains assigned to SQ-029. | NOT STARTED |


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


**Gate:** Developer reviews the completed responsive interface shell against the latest approved high-contrast mockup.

Confirm that the required sections, visual hierarchy, branding, responsive behaviour and basic keyboard accessibility have been demonstrated.

Reuse valid verification evidence from SQ-004 to SQ-008. Do not repeat previously passing checks unless subsequent changes create a relevant regression risk.

Do not revert to all-gold surfaces. The mockup is a design reference, not a code asset.

The full accessibility audit, comprehensive regression suite and release-level security review remain assigned to Phase 5.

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


## 4. Definition of done (each task)

The definition of `VERIFIED` is governed by Rules Section 12.

### Before implementation

- [ ] Task scope and acceptance criteria understood.
- [ ] Significant technical decisions and unfamiliar concepts explained.
- [ ] Applicable decision gates resolved.
- [ ] Verification level and REQUIRED checks agreed.
- [ ] Implementation authorized by the developer.

### Before READY FOR DEVELOPER TESTING

- [ ] Approved implementation completed.
- [ ] REQUIRED checks executed and actual results reported.
- [ ] Significant changes and their purpose explained in plain language.
- [ ] Unexpected findings, limitations and relevant risks explained.
- [ ] Practical developer testing walkthrough provided.
- [ ] Status and relevant evidence recorded in the progress log.

### Before VERIFIED

- [ ] Developer completed the applicable hands-on verification.
- [ ] Acceptance criteria demonstrated.
- [ ] Blocking defects resolved.
- [ ] Known limitations and non-blocking risks explained and accepted.
- [ ] Developer explicitly accepted the implementation.
- [ ] Status and acceptance evidence recorded in the progress log.

### After VERIFIED

- [ ] Developer authorizes the commit, where applicable.
- [ ] Confirm no secrets or real customer data are included in the changes to be committed.
- [ ] Commit reference recorded after the authorized commit.
- [ ] Current state updated to reflect the next proposed task.

A commit is not required before marking a task VERIFIED.

If commit authorization has not been provided, record `Pending authorization`.

If no repository changes were required, record `Not applicable`.

Keep progress records proportional to the task. Minor changes do not require lengthy audit reports or repeated documentation of unchanged evidence.

## 5. Progress log

| Date | Task | Status | Tests run / outcome | Review / commit | Notes |
|---|---|---|---|---|---|
| 2026-11-15 | Planning baseline | Complete | Documentation only; no code/tests executed | — | Development not started |
| 2026-11-16 | SQ-001 | Complete | Reference/workspace inspection and local tool-version checks only; no application tests, lint or build run | Developer approved plan in chat; no commit | Approved frontend/ React + TypeScript + Vite layout, npm lockfile, ESLint and Vitest/Testing Library tooling, Git hygiene and acceptance checks. Use root handoff Markdown specification; retain duplicate reference folders. SQ-002 remains Not started. |
| 2026-11-16 | SQ-002 | Complete | `npm install` in frontend passed (0 reported vulnerabilities); `npm --prefix frontend run build` passed including TypeScript checks; `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort` started; `curl.exe --fail --silent --show-error` requests to `/` and `/src/App.tsx` passed; `git check-ignore` confirmed exclusions and tracking exceptions. No automated tests or lint run (SQ-003). | Developer reviewed and approved completion in chat; no commit | React/TypeScript/Vite scaffold, minimal SharpQuote page, npm lockfile, strict TypeScript settings, root README and Git exclusions added; Git initialized on main. Initial install-path and sandbox errors resolved. No secrets, customer data or service integrations added. SQ-003 remains Not started. |
| 2026-11-16 | SQ-003 | Complete | In frontend: `npm ci --include=dev`, `npm run lint`, `npm run typecheck`, `npm run test` (1 passed), `npm run test:tooling` (3 passed), `npm run build`, `npm audit --json` (0 findings), and `npm ls minimatch` all passed. | Developer approved completion and initial commit in chat; reference: `537fba7` — `Initialize SharpQuote foundation and development tooling` (also checkpoints SQ-001 and SQ-002). | ESLint 10 configured; TypeScript 5.9 retained for parser compatibility. Scoped minimatch 11.0.8 override removes the vulnerable nested copy; compatibility checks and removal conditions documented. Initial missing-executable, Windows file-lock, stale-resolution and test-cleanup issues resolved. No UI changes in SQ-003. SQ-004 remains Not started. |
| 2026-11-29 | SQ-004 | Review | From the repo root: `npm --prefix frontend run lint`, `npm --prefix frontend run typecheck`, `npm --prefix frontend run test` (2 passed), `npm --prefix frontend run test:tooling` (3 passed), and `npm --prefix frontend audit --json` (0 findings). Production build and visual or keyboard inspection were not run. | Developer requested the status update and commit in chat. Visual acceptance is still outstanding, so the task stays in Review. | Theme tokens, system-font typography, focus-visible styles, skip link and brand wordmark are in the frontend. Tailwind CSS is added through `@tailwindcss/vite`. Header, hero, photography and workflow panels remain SQ-005 onward. |
| Date to confirm | SQ-004 | READY FOR DEVELOPER TESTING | Reported: 2 component tests and 3 tooling compatibility tests passed; ESLint, TypeScript, production build and Git whitespace checks passed; browser viewport, keyboard, contrast and external-resource checks completed. Production-only dependency audit reported zero findings. | Developer acceptance pending; no commit reported | Tailwind styling foundation, semantic tokens, brand wordmark and skip link implemented. Primary colour changed to #B74424. Existing Picomatch advisory reported. Verification exceeded the expected scope for a Level 1 task. Reconcile D-1, explain the skip link and advisory, and provide developer testing instructions. Evidence and workspace state require confirmation. |
| 2026-11-29 | Plan v0.3 / Rules v0.5 | — | Documentation only; no application checks run | — | Corrected section references, verification boundaries, task acceptance criteria, progress tracking and commit sequencing. Existing development phases and task IDs retained. |
| 2026-11-29 | SQ-004 acceptance | VERIFIED | Developer confirmed the task had already been verified. Existing automated evidence retained; documentation diff checked only, with no application checks rerun. | Developer explicitly accepted in chat; implementation commit `22ea52b`. Documentation commit authorized in chat; see Git history for `Update development workflow and verify SQ-004`. | Supersedes earlier pending-review and reconciliation notes for SQ-004. Styling foundation accepted as implemented, including system fonts and the skip link. Latest recorded full audit reports zero findings. SQ-005 remains NOT STARTED. |
| 2026-11-29 | SQ-005 | READY FOR DEVELOPER TESTING | `npm --prefix frontend run lint` and `npm --prefix frontend run typecheck` passed. Initial `npm --prefix frontend run test -- src/App.test.tsx` timed out starting a worker; no tests ran. Retry with `--maxWorkers=1` passed all 3 component tests. `git diff --check` passed. Generated source image inspected; browser checks, production build and audits not run. | Detailed implementation and original AI-generated image approved in chat; developer visual acceptance pending. Commit: Pending authorization. | Added AppHeader, IntroHero and local event-hire.png; composed the desktop photo panel and basic small-screen stacking using existing Tailwind tokens. No demo badge or new dependencies. Existing skip link unchanged. Image-generation mode and exact prompt recorded in README. Workflow panels remain SQ-006; detailed responsive verification remains SQ-007. |

### SQ-005 visual revision — 29 November 2026

Developer requested square edges and a narrower event photograph. Removed rounding from the outer panel and photo; reduced desktop photo width and matching content offset from 240px to 160px in `frontend/src/App.tsx`. `npm --prefix frontend run lint`, `npm --prefix frontend run typecheck` and `git diff --check` passed. Component tests were not repeated for this styling-only revision. Status: READY FOR DEVELOPER TESTING; visual acceptance pending.

Developer clarified that only the outer panel should have square corners. Restored the photo's curved inner edge while retaining its 160px width and the square outer panel. This follow-up changes one Tailwind class; diff inspection and `git diff --check` passed. Application checks were not repeated. Visual acceptance remains pending.

Developer accepted the final SQ-005 implementation on 29 November 2026 and explicitly authorized commit and push. Status: VERIFIED. This acceptance supersedes the pending-review notes above. Existing passing checks were retained; no application checks were repeated for acceptance. Commit title: `Implement SQ-005 header, hero and event photo`; see Git history for its reference. SQ-006 remains NOT STARTED.

## 6. Decisions requiring approval when reached

- AI provider/model and operational budget (Phase 3).
- Exact input-length limit, timeouts and rate controls (Phases 2–3).
- Client-side vs server-generated CSV (Phase 2); whichever is chosen must pass CSV-injection tests.
- Licensed/original event photograph and font licensing (Phase 1).
- Hosting and use of any real client messages (outside demo scope).

## 7. First task to issue to IDE AI

> **SQ-001 — Plan only.** Read the product specification, developer handoff, latest high-contrast mockup and `AI_DEVELOPMENT_RULES.md`. Inspect the workspace. Propose a minimal React/TypeScript/Vite layout, Git hygiene, test tooling, commands, files to create and acceptance checks. **Do not write code or install packages until I approve.**
