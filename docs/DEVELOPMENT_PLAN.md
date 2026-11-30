# SharpQuote — Milestone Development Plan


**Version:** 0.5
**Date:** 30 November 2026
**Conduct and testing rules:** `AI_DEVELOPMENT_RULES.md` (v0.8). This plan does not restate them.
**Source of truth:** [Product specification](SharpQuote_Developer_Handoff/SharpQuote_Product_Specification.md) (functional scope); [developer handoff](SharpQuote_Developer_Handoff/DEVELOPER_HANDOFF.md) (interactions and proposed architecture); [latest approved high-contrast warm-editorial mockup](<SharpQuote_Developer_Handoff/assets/SharpQuote Event Quote Assistant Dashboard.png>) (visual direction).


## Current state

*Updated by the AI at READY FOR DEVELOPER TESTING, BLOCKED and VERIFIED, and after an authorized commit.*

- **Last VERIFIED:** SQ-005 — developer accepted the implementation after visual review on 2026-11-29. Phase 0 remains complete.
- **Current state:** SQ-005 is VERIFIED and merged into `main`; its task branch has been deleted locally and remotely. The accepted layout has no demo badge, square outer panel corners, a curved inner photo edge and a 160px desktop photo. The existing skip link is unchanged.
- **Current deliverable:** M-01 — READY FOR DEVELOPER TESTING, committed and integrated into `main`, with enquiry terminology, relevant clarification and five-item compact review. Developer acceptance is pending.
- **Next action:** Complete developer acceptance of M-01. Then agree the detailed M-02 catalogue/pricing/PDF proposal before coding. M-02 is planned, not implementation-authorized.
- **Dependency status:** Full audit on 2026-11-30 reports zero findings after adding pinned Playwright 1.65.1. Existing package versions are unchanged; all three lint-dependency compatibility tests pass.
- **Commit:** SQ-004 implementation: `22ea52b`; acceptance/workflow documentation: `672d31b`; SQ-005: `d26bad0`; milestone plan: `bad8cf2`. M-01 implementation and product documentation: `c65ce04`, integrated into `main`.

Reuse existing verification evidence unless an implementation change or unresolved concern requires rechecking.

M-01 implementation is authorized: 10,000-character input limit, browser-generated reviewed CSV, pinned `@playwright/test@1.65.1` and its Chromium download. Complete its included work without requiring approval after each SQ checklist item. Acceptance and Git actions remain separately authorized.


## 1. Objective and boundaries

Deliver a single-page, responsive, human-reviewed enquiry-to-quotation assistant for South African event-equipment hire administrators. The target workflow includes catalogue product confirmation, deterministic pricing and customer-facing PDF, with CSV for internal export. M-01 provides the local enquiry/CSV workflow; catalogue/pricing/PDF and live AI remain planned. See the [catalogue and pricing reference](CATALOGUE_AND_PRICING_REFERENCE.md).

**Out of scope:** WhatsApp integration/automatic messaging, live stock or price-feed synchronization, invoices, booking/reservation management, payments, authentication, database/CRM, multi-tenancy, native Excel or specific downstream integration, and deployment automation. Reviewed quotation drafts/PDF are now planned; full rental management remains excluded. Use fictional customers/enquiries and attributed public reference catalogue facts.

**Process:** Deliver one approved milestone at a time. Before implementation, the AI explains the full outcome, affected files, functionality, meaningful decisions, dependencies and required checks. After approval, it completes the included SQ checklist items and relevant verification without stopping for approval between them. The developer reviews the working outcome once; fixes and retesting follow as necessary. Acceptance, commit, push and merge authorization remain separate. Never mark a milestone VERIFIED merely because code was generated.

## Delivery milestones

The milestones below are the units of planning, implementation and developer acceptance. Existing SQ IDs remain as internal requirement and progress references; they are not individual approval gates within an approved milestone. SQ-001–SQ-005 retain their completed history.

| Milestone | Included work | Reviewable outcome | Verification level | Status |
|---|---|---|---|---|
| M-01 — Working local workflow | SQ-006–SQ-015 | A complete responsive interface: load a fictional sample, obtain explicitly simulated results, edit details/items, resolve or retain uncertainty, review, edit/copy clarification, export safe reviewed CSV and reset. | 4 — integrated workflow | READY FOR DEVELOPER TESTING |
| M-02 — Catalogue, pricing and quotation draft | SQ-022–SQ-025, SQ-030–SQ-034 | A sourced reference catalogue, explicit product confirmation, deterministic reviewed pricing, quotation preview/PDF, secondary data export. | 4 — integrated commercial workflow | NOT STARTED |
| M-03 — Live extraction | SQ-016–SQ-021 | Validated FastAPI/AI extraction feeds the catalogue/pricing model; AI does not invent rates or calculate authoritative totals. | 4 — frontend/API integration | NOT STARTED |
| M-04 — Demo readiness | SQ-026–SQ-029 | Integrated regression, responsive/accessibility and security review completed; known limitations documented; fictional scenarios and a 60–90-second walkthrough ready. | 4 — milestone/release | NOT STARTED |

### M-01 — Complete working local enquiry workflow

**Scope:** Build the three workflow sections directly as a functioning local experience. Static intermediate layouts may be used during implementation but are not a separate delivery or developer approval gate. Retain the accepted SQ-005 branding, photo treatment and square outer panel; do not reintroduce the demo badge.

**Acceptance:**
- The enquiry input accepts edits, validates empty/oversized input and preserves entered text on errors.
- Clearly identified sample mode produces deterministic results only for supported fictional samples. Do not return the same canned result for an unrelated message or imply that live AI extraction occurred. Unsupported input receives an honest recoverable explanation.
- Results appear only after an explicit sample/extract action. Loading, success and error states are distinguishable; failure permits retry without losing input.
- Event details and equipment rows are editable while preserving the original enquiry wording. Unknown values remain missing; blank is distinct from zero.
- The Fourways sample retains 50 Tiffany chairs and 5 round tables; the tent's quantity/size, chair style, date year and guest count remain unresolved unless explicitly confirmed by the user.
- Captured details remain a quotation enquiry; review/export does not create an order or booking. Use "Enquiry review" and "From enquiry to quote-ready details". Clarification questions address relevant omissions only: Fourways needs year/style/tent size/tent quantity, not automatic guest-count/address/delivery/collection questions. Preserve supplied optional values and request logistics only for explicit requirements; missing optional values need not appear as unresolved quotation requirements.
- Show five compact equipment summaries per page and only one expanded editor. Preserve edits/review across navigation, clear review on actual data edits, link warnings to the correct page/item and export all items. Desktop review-body height is capped to the viewport with internal scrolling and an external review footer; mobile uses ordinary page scrolling. Optional details default to collapsed unless provided or explicitly relevant.
- Warnings explain uncertainty. Explicit review is required for export, and subsequent edits to extracted values invalidate review. Unresolved values may remain blank and clearly flagged in a reviewed export.
- Clarification text is editable and copy-only. Clipboard success/failure is reported honestly; no customer message is sent.
- CSV contains one row per requested item with repeated event metadata and edited values; tests cover commas, quotes, newlines, missing values, review gating and formula injection, including leading whitespace.
- Reset asks before discarding entered or edited data. No session storage or database is introduced.
- The complete workflow is usable at 1440, 834, 390 and 320px, without page-level horizontal overflow. Labels, keyboard access, visible focus and usable touch targets are present.

**Required verification to include in the implementation proposal:** lint/type checks; targeted component and workflow/CSV tests; browser-level happy and failure paths on desktop and mobile; visual checks at the specified widths and keyboard verification of affected controls. Reuse unchanged evidence and avoid repeating checks per SQ item. Browser-test tooling, input limits and CSV generation location must be agreed before implementation. No live API, provider credentials, pricing or stock claims are in this milestone.

**Developer review:** Demonstrate sample → extract → correct → review → copy/export, then change an extracted value and verify export requires review again. Try an empty enquiry, an unsupported enquiry and a cancelled reset.

### M-02 — Sourced catalogue, pricing and quotation draft

**Purpose:** Prepare a reviewed quotation draft from confirmed enquiry details, catalogue products and configured prices.

**Scope:** SQ-022–SQ-025 and SQ-030–SQ-034 cover approximately 20–30 sourced BK reference products, matching, deterministic pricing, business/quotation configuration, review, PDF and integrated output verification.

**Acceptance:**
- Catalogue records distinguish internal IDs from verified supplier SKUs and record source, checked date, price-book version, variant/dimensions, charging unit and inclusions. Do not blend unlabelled rates from different companies.
- Exact/ambiguous/unmatched suggestions remain explicit. Human confirmation is required before an uncertain product is priced. Never invent a SKU, quantity, size, rate or availability.
- Pricing uses deterministic application code and integer minor units, with reviewed quantities/rates/chargeable units. Possession dates do not automatically determine paid days.
- Handle inclusions, service charges, approved discounts and tax modes explicitly. Unknown, unpriced, included, not applicable and confirmed zero are distinct.
- Business/customer/quotation configuration supports identity, reference/revision, dates/validity, pricing policies and notes. Public BK facts, other suppliers' practices and editable demonstration assumptions are separate. Unverified BK tax/deposit/period/fee policies are not silently filled.
- Manual price overrides retain the source rate and record a reason. Relevant changes invalidate review; generated output reflects the current reviewed revision.
- Preserve M-01's compact paginated review, all-item export, original wording, optional-logistics relevance and recoverable errors.
- Present a quotation summary and print/PDF preview. A complete quotation draft requires review of its necessary commercial settings. Outstanding required prices/charges produce an explicitly incomplete estimate, not a misleading final total.
- Download a customer-facing PDF with appropriate business/customer/reference, relevant hire details, priced lines, charges/discounts/tax/totals, status and notes/terms. Prototype identity is SharpQuote/demo; do not present the output as an official BK quotation.
- Keep safe CSV as secondary structured export. Native Excel and software-specific integrations are outside this milestone.
- Verify complete fictional enquiry scenarios, including corrections, incomplete estimates and consistent screen/PDF/CSV output.

**Decisions before coding:** Exact file/functionality proposal, catalogue snapshot/subset, match-confirmation behaviour, pricing rules/assumptions, PDF library/version/layout, profile/customer fields, completeness/numbering/revision rules and required tests. Document approval does not authorize implementation or dependency installation.

**Verification and developer review:** Relevant lint/type/unit/browser checks; catalogue ambiguity, arithmetic/rounding/units/inclusions/tax/override cases; incomplete/zero/pending charges; review invalidation; multi-page PDF/long descriptions; consistency across screen/PDF/data export; all-item pagination and responsive/keyboard regression. Agree exact commands/tooling in the proposal.

### M-03 — Validated live extraction

**Scope and acceptance:** Complete SQ-016–SQ-021 after the catalogue/pricing model is defined. Add FastAPI/Pydantic contracts, approved provider adapter, reference-date handling, frontend integration, timeout/retry and adversarial/malformed-output tests. Validate model-derived facts and candidate product mappings before use; deterministic catalogue/settings code owns prices and totals. Missing facts remain missing, failures preserve input and retained sample mode stays explicit.

**Decision gate:** Agree provider/model, budget, backend dependencies, schemas including relevant-request context, limits/timeouts/abuse controls and API configuration. No public deployment is included.

**Verification and review:** Targeted schema, extraction, prompt-injection and invalid-model-output tests; integrated success/error browser checks; relevant frontend/backend checks. Compare unseen fictional enquiries against expected facts.

### M-04 — QA, security and demonstration readiness

**Scope and acceptance:** Complete SQ-026–SQ-029 together: integrated regression and browser coverage, responsive/keyboard/accessibility review, dependency and API/security review, 3–5 fictional enquiry scenarios and an accurate 60–90-second walkthrough. Fix blocking defects and document accepted limitations and non-blocking findings.

**Verification and review:** Run the release-relevant checks once on the integrated product, including production build and security/dependency checks. The developer signs off on the working demonstration and documented limitations. Hosting, public deployment and use of real customer data require a separate approved scope.

### Approval and change boundaries

- One detailed implementation proposal and one branch per milestone; the file list may include ordinary supporting files justified by the approved scope. Significant unexpected additions must be explained before proceeding.
- Internal SQ checklist items may be implemented and checked in a sensible dependency order without additional approval. Give progress updates and keep the log current.
- Seek a decision for new scope, unapproved dependencies, provider/cost choices, unresolved product conflicts, material security risks or changes to agreed acceptance criteria. Do not interrupt for routine implementation details.
- Stop at READY FOR DEVELOPER TESTING when the whole milestone's agreed outcome and checks are ready. Developer acceptance sets VERIFIED; committing/pushing/merging remains separately authorized.
- The phase/task tables below preserve requirement ownership and history. Milestone scope above governs the size of the delivery; all existing acceptance requirements remain applicable.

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

**Reference location:** `docs/SharpQuote_Developer_Handoff/` is the canonical handoff folder.

### Phase 1 — Responsive interface shell
**Goal:** Implement the latest **high-contrast** warm-editorial design with static placeholders.
**Depends on:** Phase 0.
**Excludes:** Working extraction and backend.


| ID | Level | Task | Acceptance evidence | Status |
|---|---|---|---|---|
| SQ-004 | 1 | Theme tokens, typography, focus styles, brand wordmark with curved orange underline. Needs D-1. | Semantic theme tokens centralized; Tailwind styling applied correctly; primary button colour supports WCAG AA contrast with white text; focus styling defined and visible on affected interactive elements where present; wordmark follows the approved mockup; font configuration does not require external font requests. Verify only the styling foundation and affected elements. | VERIFIED |
| SQ-005 | 2 | Header, hero and event-photo accent. Needs D-2. | Desktop layout follows the approved visual direction; photo is licensed or original and stored locally; mockup image is not used as a background. | VERIFIED |
| SQ-006 | 2 | Enquiry, review and clarification sections with static fictional content | Required sections present; semantic headings and labelled controls; layout follows the approved visual direction. | READY FOR DEVELOPER TESTING |
| SQ-007 | 2 | Responsive layout at 1440, 834, 390 and 320 px | No horizontal page overflow; touch targets usable; mobile sections reachable. This task owns responsive layout verification across the specified widths. | READY FOR DEVELOPER TESTING |
| SQ-008 | 2 | Component tests and keyboard/focus verification for the completed shell | Relevant component tests pass; existing interactive controls are reachable by keyboard with visible focus. Reuse applicable existing test evidence where unchanged. Full accessibility audit remains assigned to SQ-026. | READY FOR DEVELOPER TESTING |


**Gate:** Screenshot comparison against **revised high-contrast** reference. Do not revert to all-gold surfaces. The mockup is a design reference, not a code asset.

### Phase 2 — Deterministic, editable mock workflow
**Goal:** A complete end-to-end workflow with predictable local fixtures, **without live AI**.
**Depends on:** Phase 1.

| ID | Task | Acceptance evidence | Status |
|---|---|---|---|
| SQ-009 | Add controlled enquiry input, nonempty/length validation and explicit sample-mode affordance | Empty/oversized input handled; text preserved | READY FOR DEVELOPER TESTING |
| SQ-010 | Load deterministic fictional extraction fixture; implement idle/loading/success/error states | Retry works; no pretend live-AI claims | READY FOR DEVELOPER TESTING |
| SQ-011 | Implement editable event details and equipment rows, retaining original wording | Changes reflected in review state; blank distinct from zero | READY FOR DEVELOPER TESTING |
| SQ-012 | Implement uncertainty warnings and explicit review confirmation | Unknown year/quantity/variant flagged; edits invalidate prior review | READY FOR DEVELOPER TESTING |
| SQ-013 | Generate/edit/copy clarification message without sending | Clipboard success/failure feedback; text remains editable | READY FOR DEVELOPER TESTING |
| SQ-014 | Implement reviewed CSV export and safe reset confirmation | Corrected values exported; review required; formula injection/quoting tests pass | READY FOR DEVELOPER TESTING |
| SQ-015 | Add browser-level happy-path and failure-path tests | Paste → fixture → edit → review → copy/export passes on desktop and mobile | READY FOR DEVELOPER TESTING |


**Gate (included in M-01 review):** Demonstrate the entire local sample workflow with fictional data, including editing, uncertainty, explicit review, copy and safe CSV export. Preserve unresolved sample values and avoid invented facts. Reuse valid SQ-004–SQ-015 evidence. Phase 1 and Phase 2 are delivered together through M-01; the full release-level audit remains in M-04.

### Phase 3 — Catalogue, pricing and quotation draft (M-02)

**Depends on:** Developer acceptance of M-01 and approval of the expanded implementation proposal.
**Excludes:** Live AI, live stock, automated sending, invoices, payments and booking management.

| ID | Task | Acceptance evidence | Status |
|---|---|---|---|
| SQ-022 | Define sourced catalogue and price/profile schemas | Attributed reference data, internal IDs versus supplier SKUs, variants, units, source versions and verification/assumption status explicit | NOT STARTED |
| SQ-023 | Provide a catalogue read path, initially local | Reviewed data available without a backend; stable contract and validation; no live stock claim | NOT STARTED |
| SQ-024 | Suggest exact/ambiguous/unmatched catalogue products | Candidate selection is explicit; ambiguous variants/tent sizes are not silently confirmed | NOT STARTED |
| SQ-025 | Confirm/correct products and preserve reviewed choices | Product changes invalidate review and exports use chosen values; no invented codes/prices | NOT STARTED |
| SQ-030 | Implement deterministic line and quotation pricing | Quantities, rates, hire units, inclusions, services, discounts, tax modes, rounding and unknown/zero cases tested | NOT STARTED |
| SQ-031 | Add configurable business/customer/quotation details | Identity/reference/revision/dates/policies and manual overrides with provenance; no guessed BK terms or persisted-history claim | NOT STARTED |
| SQ-032 | Integrate pricing review and quotation summary | Relevant edits invalidate review; partial estimates distinguished from complete reviewed drafts; compact all-item workflow preserved | NOT STARTED |
| SQ-033 | Implement quotation preview and PDF download | Multi-page/long-text layout verified; totals/terms/status match reviewed state; manual sending; CSV remains secondary | NOT STARTED |
| SQ-034 | Verify the integrated quotation workflow and outputs | Catalogue-to-priced-draft/browser regression, corrections, incomplete estimates and consistent screen/PDF/data export | NOT STARTED |

**Gate:** Developer reviews a concrete priced draft using the reference catalogue and explicit assumptions. Missing commercial details must be visible. Reference data does not confirm inventory or constitute an official BK quotation.

### Phase 4 — Validated extraction backend (M-03)

**Depends on:** M-02's catalogue/pricing model and an approved backend/provider proposal.
**Excludes:** Live stock/pricing feeds and autonomous commercial decisions.

| ID | Task | Acceptance evidence | Status |
|---|---|---|---|
| SQ-016 | Set up FastAPI, Pydantic schemas and pytest | Contract validation and local startup pass | NOT STARTED |
| SQ-017 | Implement validated extraction endpoint with reference date, initially stubbed | Invalid/empty/oversized data rejected; original text and uncertainty/context preserved | NOT STARTED |
| SQ-018 | Add an approved AI provider behind an adapter | Server-side secrets, validated output and approved cost controls; no AI-invented rates/totals | NOT STARTED |
| SQ-019 | Normalize explicit facts and preserve uncertain/source wording | Partial/relative dates and product ambiguity remain unconfirmed; no inferred quantities | NOT STARTED |
| SQ-020 | Connect the existing workflow with timeout/retry/recovery | Failures preserve input and cannot fabricate success or bypass human review | NOT STARTED |
| SQ-021 | Add adversarial, malformed-output and regression fixtures | Prompt-injection is data; invalid output fails closed; unseen enquiries assessed separately from fixture simulation | NOT STARTED |

**Gate:** Validated extraction feeds reviewed catalogue/pricing state; credentials stay server-side and original messages are not logged by default.

### Phase 5 — QA, security and demonstration readiness (M-04)
**Goal:** Verify the complete MVP and prepare a credible demonstration.
**Depends on:** M-01–M-03.

| ID | Task | Acceptance evidence | Status |
|---|---|---|---|
| SQ-026 | Run full unit/integration/browser regression suite and responsive/keyboard audit | Results documented; blockers fixed | Not started |
| SQ-027 | Review dependencies, API input limits, CORS, secrets, logging, CSV formula injection and error handling | Findings and fixes documented; no critical unresolved issues | Not started |
| SQ-028 | Test 3–5 fictional enquiry scenarios including ambiguity and malformed responses | Expected results and unresolved fields verified | Not started |
| SQ-029 | Prepare a 60–90-second walkthrough | Walkthrough covers fictional enquiries, corrections, review and quotation output; sample mode and reference prices are labelled | Not started |

**Gate:** Developer signs off on tested behaviour, output accuracy, security and known limitations. Production deployment and real customer use require separate scope/review.


## 4. Definition of done (each delivery milestone)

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

| Date | Work | Status | Result / reference |
|---|---|---|---|
| 2026-11-16 | SQ-001–SQ-003 | VERIFIED | Frontend foundation and development tooling. Build, lint, type checks, component/tooling tests and dependency audit passed. Commit `537fba7`. |
| 2026-11-29 | SQ-004 | VERIFIED | Semantic styling tokens, system fonts, wordmark and keyboard focus. Lint, type, component/tooling tests and audit passed. Implementation `22ea52b`; acceptance/workflow documentation `672d31b`. |
| 2026-11-29 | SQ-005 | VERIFIED | Header, hero and local event photo; square outer panel and curved 160px photo. Lint, type checks and 3 component tests passed. Commit `d26bad0`; merged into main. |
| 2026-11-29 | Milestone plan | Complete | Consolidated delivery milestones. Documentation checks passed. Commit `bad8cf2`. |
| 2026-11-30 | M-01 | READY FOR DEVELOPER TESTING | Local sample extraction, editable enquiry/items, relevant clarification, compact review, safe CSV and reset. Commit `c65ce04`, integrated into main; developer acceptance pending. Verification below. |

### M-01 implementation and verification

**Delivered:** Three connected workflow panels, three fictional samples, 10,000-character validation, recoverable unsupported-input errors, original wording retained, editable event/items, relevant uncertainty warnings, review gating/invalidation, editable copy-only clarification, safe reviewed CSV and confirmed replacement/reset. State stays in memory. No runtime dependency or external service is added; Playwright 1.65.1 is a pinned development dependency.

Equipment uses five summaries per page and one expanded editor. Navigation retains edits and review; actual data edits clear review. Warnings open the affected item/page. Desktop review content is capped at `min(65dvh, 44rem)`, with review confirmation outside the scrolling body; mobile uses ordinary page scrolling. Optional details start collapsed unless supplied or relevant.

CSV retains the handoff column order and appends `event_date_raw`, `tent_size` and `item_description`. Every item exports regardless of the displayed page. Changing item identity clears stale sample SKU suggestions.

**Recorded checks:**

- Lint and TypeScript checks passed.
- Unit/component suite: 28 tests passed across 4 files. After final copy/mobile refinement, all 8 App tests passed again.
- Lint-dependency compatibility: 3 tests passed. Full dependency audit on 30 November 2026 reported zero findings.
- Browser suite: 7 passed, 1 duplicate mobile viewport sweep intentionally skipped. After final mobile refinement, targeted layout/20-item checks reported 3 passed, 1 duplicate sweep skipped.
- Browser checks covered 1440/834/390/320px widths, keyboard reachability, 20-item pagination, retained edits, warning navigation, all-item export and desktop/mobile scrolling. Screenshots were inspected; coverage uses Chromium mobile emulation.
- Production build and whitespace checks passed.

**Developer review:** Follow the README's local sample workflow. Correct Fourways chairs from 50 to 45, retain unknown tent quantity, review, copy a clarification reply and download CSV. Verify corrected values and original wording. Edit another field and confirm review is required again. Check relevant clarification, item disclosures, layout/keyboard use and cancelled reset.

M-01 remains pending developer acceptance. M-02–M-04 are not started.

## 6. Decisions requiring approval when reached

- M-02: catalogue subset/snapshot, pricing assumptions, tax/hire/inclusion settings, overrides, quote completeness/numbering, PDF library/layout and output requirements.
- M-03: AI provider/model/budget, backend schemas/dependencies, timeouts and rate controls. M-01's approved 10,000-character limit remains unchanged until explicitly revised.
- Browser-generated CSV was approved for M-01 on 2026-11-30; any later migration to server generation needs a proposal and equivalent security coverage.
- Hosting, real client messages and official business quotation issuing require separate approval.
