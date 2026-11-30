# SharpQuote — Developer Handoff v0.3
**Date:** 30 November 2026
**Status:** M-01 pending developer acceptance; catalogue, pricing, PDF and live extraction planned. See [development plan](../DEVELOPMENT_PLAN.md).
**Primary references:** [Product specification](SharpQuote_Product_Specification.md) and [approved design reference](<assets/SharpQuote Event Quote Assistant Dashboard.png>)

## 1. Purpose and scope
A single-page responsive assistant for South African event-equipment hire administrators. Target workflow: paste a WhatsApp/email enquiry, extract facts, confirm catalogue products, resolve relevant uncertainty, apply deterministic reviewed pricing and download a quotation draft PDF. CSV is secondary internal handover. Current M-01 implements the local fictional-sample enquiry/CSV workflow only; sourced pricing/PDF and live AI remain planned. This is not a full rental-management or WhatsApp system.

**Enquiry handling:** Captured details remain a quotation enquiry; review/export does not imply an order or booking. Clarify only relevant omissions: missing logistics are not automatically required unless an explicit delivery/setup/collection request needs them. Guest count is requested only where equipment requirements depend on it; setup surface is requested where relevant to the equipment/setup. Supplied optional details remain captured.

The visual direction uses high contrast with an event-hire photograph, distinctive sweeping orange underline beneath the SharpQuote wordmark, dark readable typography, light surfaces, terracotta primary buttons, gentle borders, and a compact mobile layout.

BK Party Hire's published catalogue supplies the planned reference products and rates. Keep source data separate from configurable business policies. See the [catalogue and pricing reference](../CATALOGUE_AND_PRICING_REFERENCE.md).

## 2. Visual implementation guidance
Use the semantic tokens in `frontend/src/index.css`.

| Token | Value | Use |
|---|---|---|
| `--background` | `#F7F8FA` | Page canvas |
| `--card` | `#FFFFFF` | Workflow panels |
| `--foreground` | `#242424` | Body text and headings |
| `--primary` | `#B74424` | Primary actions |
| `--primary-hover` | `#963719` | Primary hover |
| `--brand-accent` | `#C65B35` | Brand accent |
| `--brand-underline` | `#F07819` | Curved wordmark underline |
| `--border` | `#D8DBE2` | Separators |
| `--success` | `#237A57` | Success status |
| `--warning` | `#87540A` | Incomplete or uncertain fields |

Use system sans-serif fonts, the existing wordmark component and the original local event photograph. The outer panel has square corners; the 160px desktop photo keeps its curved inner edge.

### Desktop layout (approximately >= 1100px)
- Header: SharpQuote wordmark + orange underline and descriptive subtitle. No demo badge; label sample extraction at its controls instead.
- Event photo is a narrow decorative strip / panel on the left, with no information hidden behind it.
- Hero: “From enquiry to quote-ready details” and one short explanatory line.
- Current M-01 regions: **Customer enquiry**, **Enquiry review**, **Customer clarification**. Planned M-02: enquiry input, enquiry/product/pricing review and quotation summary/preview, with editable clarification retained. PDF becomes the primary customer-facing download; CSV becomes secondary data export.
- Equipment uses five compact summaries per page and a single expanded editor. Warnings navigate to the relevant item/page. The review body has a viewport-aware maximum height with internal desktop scrolling; review confirmation sits outside it. All items are included in review and export regardless of the displayed page.
- Prefer sufficient space for editable fields and tables; adjust widths from the concept as needed. Do not sacrifice readability to match the image pixel-for-pixel.

### Tablet (roughly 700–1099px)
- Header and hero stay visible; collapse to two columns if comfortable, otherwise stack.
- Place enquiry first, review second, clarification/export last.
- Do not allow the item table to become illegible; horizontal scrolling within the table is acceptable.

### Mobile (roughly < 700px)
- Single column. Header and short hero; enquiry input and Extract action first.
- Use collapsible sections for event details, equipment, and clarification; retain visible warning counts.
- Buttons span the available width; support touch targets ~44px tall.
- Use the same five-item pagination and single expanded editor with ordinary page scrolling. Do not create a nested vertical scrolling review area on mobile. Keep optional details collapsed unless supplied or relevant.
- Decorative event photography may become a short banner or be hidden if it pushes the task below the fold.
- No phone bezel, fake OS status bar, or mockup chrome in the implemented app.

## 3. Component map
Functional component responsibilities:

```
App
├── AppHeader / BrandWordmark
├── IntroHero / event photo
├── EnquiryPanel (text, examples, extract, loading/error)
├── ReviewWorkspace
│   ├── EventDetailsForm
│   ├── EquipmentList (five per page, one expanded editor)
│   └── ReviewWarnings
├── ClarificationPanel (generate, edit, copy)
└── ExportActions (review confirmation, CSV download, reset)
```

Planned M-02 additions to this map: catalogue product confirmation, deterministic pricing, quotation summary/preview and PDF/data export. These components do not exist yet; select exact files/interfaces in the implementation proposal.

## 4. Core state model
- `rawMessage`: original pasted text, never silently modified.
- `referenceDate`: explicit date used to interpret partial/relative dates.
- `extractionStatus`: `idle | loading | success | error`.
- `draft`: extracted event details, equipment lines, source evidence, missing fields and warnings.
- `catalogue`: small local sample list with explicit SKUs/variants.
- `reviewed`: explicit human confirmation; **any subsequent edit to extracted values invalidates prior review**.
- `clarificationMessage`: editable user-facing draft; copy only, no sending.
- `exportStatus`: `idle | exporting | success | error`.

**Important:** Never conflate `missing`, `unknown`, and `confirmed`; do not substitute a default value for an unprovided customer detail. Planned commercial state additionally distinguishes unpriced, included, not applicable and confirmed zero. Keep catalogue/source rate, selected product, quote-specific overrides/reasons, chargeable units, charges/tax/discounts and reviewed quotation revision. Changes to relevant facts, rates or policies invalidate review. No persisted quote history is implied.

## 5. Interaction specification
1. **Paste:** accept nonempty free text; enforce a configurable maximum length and show helpful inline errors.
2. **Extract:** disable repeated requests while loading; preserve pasted text if request fails; allow retry.
3. **Review:** show every explicitly requested equipment item; editable event fields and item rows; warn on missing year, ambiguous variant, unknown tent size and absent quantities.
4. **Catalogue matching:** show `matched`, `needs_confirmation`, or `unmatched`; suggestions do not become confirmed SKUs without review.
5. **Clarification:** generate a suggested message from unresolved fields; allow user edits; Copy action gives visible feedback; never auto-send.
   Only relevant omissions generate questions. For Fourways, ask about the event year, Tiffany style, tent size and tent quantity; do not automatically ask for guest count, venue address or delivery/collection dates. Draft context explicitly records any logistics or guest-count requirements; do not guess requirements from empty fields or keyword matching.
6. **Review confirmation:** explicitly review all items/pages. M-01 may export relevant unresolved fields as blank/flagged data. M-02 additionally reviews pricing/policies: unpriced or required commercial gaps produce an incomplete estimate, not a complete quotation. Capture/export does not create a booking.
7. **Output:** M-01 exports reviewed CSV with one row per item and formula protection. Planned M-02 adds quotation preview/PDF as primary output; use current reviewed products, rates and totals. CSV remains secondary handover. Downloading never sends anything or guarantees downstream system compatibility.
8. **Reset:** warn before discarding entered/edited data; clear all workflow state only after confirmation.

### Empty, loading, error, and success states
- Initial: enquiry example available; no fabricated extracted result shown until example mode is deliberately selected/extracted.
- Loading: progress text (“Extracting enquiry…”), button busy state; don't erase original text.
- Extraction error: recoverable message + Retry, no fake result.
- Missing details: clear amber warning and inline reason; never use red for ordinary incomplete information.
- Export success: concise download confirmation; export failure: retry without losing review.
- Copy feedback: “Message copied” after clipboard success; provide fallback selection when clipboard is unavailable.

## 6. API contract — proposed for M-03, not current implementation
`POST /api/extract`

Request:
```json
{
  "raw_message": "Hi, I need 50 Tiffany chairs, 5 round tables and a stretch tent for a birthday party in Fourways on 28 November. Setup is on grass.",
  "reference_date": "2026-11-15"
}
```

Response: see `examples/extraction_response.json`. The year in the example date is **unconfirmed** because the original message omitted it. Validate all structured responses with Pydantic and reject malformed model output rather than repairing by inventing facts.

M-02 initially exposes local sourced catalogue/profile data through a stable read interface. A later `GET /api/catalogue` can expose equivalent validated data. The existing `examples/sample_catalogue.json` remains a fictional fixture for sample extraction. Extend schemas in an approved proposal to include confirmed products, pricing provenance and explicit clarification relevance; AI must not supply authoritative rates/totals.

Keep provider credentials on the server. No customer data logging by default. If live AI is unavailable, clearly label deterministic sample mode; never misrepresent it as a live extraction.

## 7. Secondary CSV export schema (implemented M-01 baseline)
Recommended columns in order:
`enquiry_id,event_date,event_date_confirmed,suburb,venue_address,guest_count,surface_type,delivery_date,collection_date,raw_item_text,category,variant,quantity,unit,sku,match_status,notes,unresolved_fields,reviewed`

- One line per equipment item; repeat event metadata on each row.
- Blank is different from `0`.
- ISO `YYYY-MM-DD` only for confirmed dates; leave unconfirmed date blank and preserve its raw wording in notes/unresolved fields.
- Quote fields per CSV rules; escape embedded commas, quotes and newlines; prefix potentially dangerous formula-leading values (`=`, `+`, `-`, `@`, including after whitespace) before spreadsheet export.
- UTF-8; test with spreadsheet applications commonly used by clients.

### Planned quotation/pricing output (M-02)

Catalogue records need internal product ID, optional verified supplier SKU, name/variant/dimensions, units, source URL/date/version and rate/charging basis/inclusions. Keep public reference rates separate from configurable demo/business policy assumptions. Do not blend suppliers' rates or impersonate BK.

Use deterministic integer-minor-unit calculations for reviewed rates, quantities, chargeable units, service charges, discounts and tax modes. Possession dates are not automatically paid days. Preserve product-specific inclusions and manual override reasons; unknown fees are pending, not free. Keep booking payments and refundable security separate from rental charges. Do not invent BK tax, period, deposit, expiry or delivery policy.

The planned PDF includes business/customer identity, reference/revision/date/validity, relevant hire details, priced lines, charges/discounts/tax/totals, notes and completeness status. Verify long descriptions and multi-page output. Current reviewed state, PDF and secondary data export must agree; relevant edits invalidate review. Native Excel, software-specific integration, online acceptance, invoices and automatic sending are outside current scope. Choose/pin the PDF library only after proposal approval.

## 8. Accessibility and responsive quality
- Keyboard access to every editable field, action and disclosure.
- Labels for controls; visible focus rings; semantic table headers on desktop.
- Warnings identified with text/icons, not color alone.
- Maintain readable contrast; avoid tiny badges and placeholder-only labels.
- At 320px wide, avoid horizontal page overflow; table may scroll internally.
- Test desktop 1440px, tablet 834px, mobile 390px and 320px.

## 9. Delivery order (local IDE)

**M-01 — Local enquiry workflow:** Complete developer acceptance of the existing fictional sample, correction, clarification and safe CSV flow.

**M-02 — Catalogue/pricing/quotation draft:** Source approximately 20–30 BK reference products, confirm matching, implement deterministic pricing/profile settings and reviewed PDF/secondary data output. Verify the complete workflow and consistency across outputs using fictional cases.

**M-03 — Live extraction:** Add the approved FastAPI/Pydantic/AI adapter against the defined model, with server-side secrets, reference-date handling and recoverable invalid-output paths. AI suggests facts/matches; application code owns commercial calculations.

**M-04 — Integrated demonstration readiness:** Regression, responsive/keyboard, security and output accuracy checks, with a documented walkthrough and known limitations.

## 10. Acceptance scenarios
- Given the sample enquiry, detect **50 Tiffany chairs**, **5 round tables**, and **one tent request with unknown size/quantity**, with suburb Fourways and grass surface.
- Do **not** infer a guest count or a confirmed event year from the example.
- An ambiguous Tiffany chair style must remain unconfirmed unless a catalogue variant is selected.
- Editing quantity from 50 to 45 must change the exported CSV to 45.
- Review confirmation must reset after edits.
- Invalid AI JSON must display an error without destroying the input.
- Test CSV values containing `=SUM(1,1)`, commas, quotes and multiline text.
- A narrow mobile screen must preserve the full paste → extract → review → clarification → export workflow.

Planned M-02 acceptance additionally covers catalogue ambiguity, price provenance, units/rounding/tax/inclusions/overrides, unknown-versus-zero charges, review invalidation, and PDF/data consistency including all paginated items. No unpriced item may silently contribute a zero to a complete quotation.

## 11. Out of scope
No WhatsApp API/automated sending, real-time stock/price-feed synchronization, payments, invoices, booking/reservation management, routing, logins, database/CRM, multi-tenant SaaS, subscriptions or live Sheets integration. Reviewed sourced pricing and quotation-draft PDF are now planned M-02 work; official business issuing/deployment and particular downstream integrations require separate scope.

## 12. Open implementation decisions
- Approve M-02 catalogue subset/snapshot, matching, profile assumptions, pricing/completeness rules, PDF library/layout and tests before coding. No specific numeric fallback business policy is approved.
- Retain approved browser-generated CSV for current M-01. Select quotation generation architecture in M-02's proposal; any migration must preserve security/correctness coverage.
- Retain the approved original local event photo/system fonts; any replacement needs a proposal.
- Agree M-03 provider/model/budget, validation/context schemas and API/security controls. Validate brand/domain and obtain appropriate business authorization before any commercial launch.
