# SharpQuote — Developer Handoff v0.1
**Date:** 15 November 2026  
**Status:** Approved visual direction; Phase 0 complete; see [development plan](../DEVELOPMENT_PLAN.md) for current task status  
**Primary references:** [Product specification](SharpQuote_Product_Specification.md) and [approved design reference](<assets/SharpQuote Event Quote Assistant Dashboard.png>)

## 1. Purpose and scope
A single-page responsive tool for event equipment hire administrators in South Africa. Paste a customer enquiry (WhatsApp/email copied manually), extract event facts and equipment requests, review and correct them, prepare an editable clarification message, and export a reviewed CSV. This is a **demo MVP**, not a quotation engine, inventory system or WhatsApp integration.

The mockup is a visual target, **not proof of working behaviour**. The approved aesthetic is the **high-contrast warm-editorial direction** with an event-hire photograph, distinctive sweeping orange underline beneath the SharpQuote wordmark, dark readable typography, light surfaces, terracotta primary buttons, gentle borders, and a compact mobile layout. This supersedes the earlier gold-heavy backgrounds, as specified in the [AI development rules](../AI_DEVELOPMENT_RULES.md).

## 2. Visual implementation guidance
These are **historical proposed starter tokens**, not colors measured from the image. The cream/gold background suggestions below are superseded by the approved high-contrast direction; they are not the final implementation palette. Select final tokens during SQ-004 against the supplied mockup and contrast requirements.

| Token | Suggested value | Use |
|---|---|---|
| `--page` | `#F8F0E6` | warm cream canvas |
| `--surface` | `#FFFDF9` | input, review, and clarification panels |
| `--surface-muted` | `#F7E8D9` | field groups / subtle accents |
| `--ink` | `#2C1A15` | dark brown body and headings |
| `--accent` | `#C7471D` | primary actions |
| `--accent-hover` | `#A83717` | button hover |
| `--brand-underline` | `#F07819` | curved brand underline |
| `--border` | `#E8D6C8` | separators |
| `--success` | `#237B47` | confirmed catalogue match |
| `--warning` | `#9A5B08` | incomplete/uncertain fields |

Use a readable sans-serif for application controls; a restrained editorial serif may be used for the main hero headline. The curved orange logo underline can be implemented as an inline SVG or CSS pseudo-element. Do **not** use the mockup image itself as a UI background or treat it as extractable code. The event photo in the mockup is visual inspiration, not a licensed standalone asset: obtain a properly licensed image or create an original one before production.

### Desktop layout (approximately >= 1100px)
- Header: SharpQuote wordmark + orange underline, descriptive subtitle, `Demo (v0.1)` chip.
- Event photo is a narrow decorative strip / panel on the left, with no information hidden behind it.
- Hero: “From enquiry to quote-ready order” and one short explanatory line.
- Three adjacent functional regions: **Customer enquiry** (input + Extract), **Extracted order** (editable event details + equipment rows), **Customer clarification** (editable message + Copy + Export + Reset).
- Prefer sufficient space for editable fields and tables; adjust widths from the concept as needed. Do not sacrifice readability to match the image pixel-for-pixel.

### Tablet (roughly 700–1099px)
- Header and hero stay visible; collapse to two columns if comfortable, otherwise stack.
- Place enquiry first, review second, clarification/export last.
- Do not allow the item table to become illegible; horizontal scrolling within the table is acceptable.

### Mobile (roughly < 700px)
- Single column. Header and short hero; enquiry input and Extract action first.
- Use collapsible sections for event details, equipment, and clarification; retain visible warning counts.
- Buttons span the available width; support touch targets ~44px tall.
- Decorative event photography may become a short banner or be hidden if it pushes the task below the fold.
- No phone bezel, fake OS status bar, or mockup chrome in the implemented app.

## 3. Component map
Suggested React components, not a required file hierarchy:

```
App
├── AppHeader / BrandWordmark
├── HeroIntro / EventPhotoAccent
├── EnquiryInput (text, examples, extract, loading/error)
├── ReviewWorkspace
│   ├── EventDetailsForm
│   ├── EquipmentTable / MobileEquipmentList
│   └── ReviewWarnings
├── ClarificationEditor (generate, edit, copy)
└── ExportActions (review confirmation, CSV download, reset)
```

## 4. Core state model
- `rawMessage`: original pasted text, never silently modified.
- `referenceDate`: explicit date used to interpret partial/relative dates.
- `extractionStatus`: `idle | loading | success | error`.
- `draft`: extracted event details, equipment lines, source evidence, missing fields and warnings.
- `catalogue`: small local sample list with explicit SKUs/variants.
- `reviewed`: explicit human confirmation; **any subsequent edit to extracted values invalidates prior review**.
- `clarificationMessage`: editable user-facing draft; copy only, no sending.
- `exportStatus`: `idle | exporting | success | error`.

**Important:** Never conflate `missing`, `unknown`, and `confirmed`; do not substitute a default value for an unprovided customer detail.

## 5. Interaction specification
1. **Paste:** accept nonempty free text; enforce a configurable maximum length and show helpful inline errors.
2. **Extract:** disable repeated requests while loading; preserve pasted text if request fails; allow retry.
3. **Review:** show every explicitly requested equipment item; editable event fields and item rows; warn on missing year, ambiguous variant, unknown tent size and absent quantities.
4. **Catalogue matching:** show `matched`, `needs_confirmation`, or `unmatched`; suggestions do not become confirmed SKUs without review.
5. **Clarification:** generate a suggested message from unresolved fields; allow user edits; Copy action gives visible feedback; never auto-send.
6. **Review confirmation:** explicitly mark the draft reviewed. Unresolved fields may remain blank, but they must remain marked unresolved in export.
7. **Export:** one CSV row per requested item with repeated event metadata; use user-corrected values; refuse export before explicit review; protect spreadsheet cells against formula injection.
8. **Reset:** warn before discarding entered/edited data; clear all workflow state only after confirmation.

### Empty, loading, error, and success states
- Initial: enquiry example available; no fabricated extracted result shown until example mode is deliberately selected/extracted.
- Loading: progress text (“Extracting enquiry…”), button busy state; don't erase original text.
- Extraction error: recoverable message + Retry, no fake result.
- Missing details: clear amber warning and inline reason; never use red for ordinary incomplete information.
- Export success: concise download confirmation; export failure: retry without losing review.
- Copy feedback: “Message copied” after clipboard success; provide fallback selection when clipboard is unavailable.

## 6. API contract — proposed, subject to implementation
`POST /api/extract`

Request:
```json
{
  "raw_message": "Hi, I need 50 Tiffany chairs, 5 round tables and a stretch tent for a birthday party in Fourways on 28 November. Setup is on grass.",
  "reference_date": "2026-11-15"
}
```

Response: see `examples/extraction_response.json`. The year in the example date is **unconfirmed** because the original message omitted it. Validate all structured responses with Pydantic and reject malformed model output rather than repairing by inventing facts.

`GET /api/catalogue`: returns fictional example catalogue entries; see `examples/sample_catalogue.json`.

Keep provider credentials on the server. No customer data logging by default. If live AI is unavailable, clearly label deterministic sample mode; never misrepresent it as a live extraction.

## 7. CSV export schema
Recommended columns in order:
`enquiry_id,event_date,event_date_confirmed,suburb,venue_address,guest_count,surface_type,delivery_date,collection_date,raw_item_text,category,variant,quantity,unit,sku,match_status,notes,unresolved_fields,reviewed`

- One line per equipment item; repeat event metadata on each row.
- Blank is different from `0`.
- ISO `YYYY-MM-DD` only for confirmed dates; leave unconfirmed date blank and preserve its raw wording in notes/unresolved fields.
- Quote fields per CSV rules; escape embedded commas, quotes and newlines; prefix potentially dangerous formula-leading values (`=`, `+`, `-`, `@`, including after whitespace) before spreadsheet export.
- UTF-8; test with spreadsheet applications commonly used by clients.

## 8. Accessibility and responsive quality
- Keyboard access to every editable field, action and disclosure.
- Labels for controls; visible focus rings; semantic table headers on desktop.
- Warnings identified with text/icons, not color alone.
- Maintain readable contrast; avoid tiny badges and placeholder-only labels.
- At 320px wide, avoid horizontal page overflow; table may scroll internally.
- Test desktop 1440px, tablet 834px, mobile 390px and 320px.

## 9. Build order (local IDE)
**Phase A — UI with deterministic fixtures:** layout, responsive behavior, editable fields, review confirmation, clarification editing/copy, CSV export. No live AI.

**Phase B — extraction API:** FastAPI/Pydantic, structured extraction, normalization, retry/error handling, explicit reference date.

**Phase C — catalogue matching:** small fictional local catalogue, suggestions and ambiguity flags; no live stock or prices.

**Phase D — sales demo:** synthetic enquiry scenarios, 60–90-second screen recording, targeted outreach; measure replies and paid discussions, not unverified time savings.

## 10. Acceptance scenarios
- Given the sample enquiry, detect **50 Tiffany chairs**, **5 round tables**, and **one tent request with unknown size/quantity**, with suburb Fourways and grass surface.
- Do **not** infer a guest count or a confirmed event year from the example.
- An ambiguous Tiffany chair style must remain unconfirmed unless a catalogue variant is selected.
- Editing quantity from 50 to 45 must change the exported CSV to 45.
- Review confirmation must reset after edits.
- Invalid AI JSON must display an error without destroying the input.
- Test CSV values containing `=SUM(1,1)`, commas, quotes and multiline text.
- A narrow mobile screen must preserve the full paste → extract → review → clarification → export workflow.

## 11. Out of scope / commercial boundaries
No WhatsApp API, automated messaging, real stock availability, final quotes/prices, payments, delivery routing, PDF quotes, logins, database, multi-tenant SaaS, CRM or Google Sheets synchronization. The implementation price range discussed earlier is **not validated**. Do not add features until a real buyer justifies them.

## 12. Open implementation decisions
- Select AI provider/model only after basic UI works; optimize for low operating cost.
- Choose client-side vs server CSV generation based on tested escaping and security.
- Choose a licensed event image and font pair.
- Validate brand/trademark/domain availability before commercial launch.
