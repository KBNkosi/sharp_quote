# SharpQuote — Product Specification

**Version:** 0.3
**Date:** 30 November 2026
**Status:** M-01 implemented; catalogue, pricing, PDF and live extraction planned.
**Market:** South African event-equipment hire businesses.

## 1. Product purpose and current implementation

SharpQuote is a human-reviewed assistant for turning WhatsApp/email enquiries into catalogue-matched quotation drafts. It captures stated requirements, proposes product matches, highlights relevant uncertainty and carries confirmed details into deterministic pricing and a customer-facing quotation document.

An enquiry is not a committed order. Extraction, review, pricing and document download do not create a booking, reserve inventory or send anything to a customer.

**Implemented now:** M-01 provides explicit fictional-sample extraction, editable enquiry details and equipment, relevant clarification, human review and safe CSV export. It is READY FOR DEVELOPER TESTING; acceptance is pending. There is no live AI, reference price book, pricing engine or PDF quotation implementation yet.

**Next planned capability:** A sourced reference catalogue, confirmed product selection, reviewed pricing, quotation preview/PDF and secondary data export. Live AI follows this commercial workflow. See the [development plan](../DEVELOPMENT_PLAN.md) for status and implementation gates.

## 2. Product outcome

Prepare a reviewed quotation draft from a customer enquiry: capture requirements, confirm catalogue products, resolve relevant missing details, calculate prices and export the document.

The administrator controls product selection, corrections, review and sending.

## 3. User and target workflow

One quotation administrator; no login, customer accounts or multi-user permissions.

1. Paste a fictional/authorized enquiry; preserve the original wording.
2. Extract stated facts; distinguish sample simulation from live AI.
3. Confirm catalogue products/variants and quantities; leave uncertain lines unresolved.
4. Prepare only relevant clarification questions; preserve supplied optional logistics.
5. Apply sourced prices and configured pricing rules, with transparent manual overrides.
6. Review all enquiry and commercial details. Identify partial/incomplete estimates.
7. Preview and download a customer-facing quotation PDF when implemented; optionally export structured data for internal use.
8. The administrator manually sends the reviewed document using their existing channel.

CSV provides structured internal export. Native Excel export and software-specific integrations are outside the current scope.

## 4. Functional requirements

Existing IDs retain traceability; new commercial requirements are planned work, not claims of completion.

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Nonempty/length validation for pasted enquiry text; preserve input on failure. | Must |
| FR-02 | Capture stated event date, location, guest count, surface, delivery/collection preferences and equipment without inventing facts. | Must |
| FR-03 | Multiple editable equipment lines, quantities, original wording, category and variant. | Must |
| FR-04 | Suggest catalogue matches; explicitly confirm ambiguous products; never invent supplier SKUs. | Must |
| FR-05 | Flag relevant uncertainty, including missing quantity, ambiguous style, tent dimensions and unconfirmed dates. | Must |
| FR-06 | Human correction and review; relevant changes invalidate review. | Must |
| FR-07 | Editable, copy-only clarification; honest clipboard feedback; no automatic sending. | Must |
| FR-08 | Safe UTF-8 CSV/data export for internal use; one row per requested item, with source/corrected data retained. | Must |
| FR-09 | Recoverable extraction failures without lost input or fabricated success. | Must |
| FR-10 | Fictional sample scenarios, clearly identified as simulated. | Should |
| FR-11 | Session storage, live Sheets sync and full rental-business management remain excluded. | Out of scope |
| FR-12 | Source-backed catalogue and price records with units, variants, version/date, URL and verification status. | Must; planned M-02 |
| FR-13 | Deterministic line pricing, hire-unit rules, inclusions, additional charges, discounts and configured tax treatment. | Must; planned M-02 |
| FR-14 | Configurable business profile and quotation/customer details; public facts separate from editable demonstration assumptions. | Must; planned M-02 |
| FR-15 | Reviewed quotation preview and downloadable PDF with accurate totals, status, terms and pagination. | Must; planned M-02 |
| FR-16 | Record manual rate overrides and their reasons; retain source rate/version without silently changing reviewed prices. | Must; planned M-02 |
| FR-17 | Integrated workflow verification and consistent reviewed values across screen, PDF and data export. | Must; planned M-02/M-04 |

## 5. Data specification

The following is the target model, not the current API contract. Final types/schema changes belong in the implementation proposal.

| Entity | Information |
|---|---|
| Enquiry | Internal ID, original message, extraction mode/status, stated event facts and source evidence. |
| Event/context | Original date wording, confirmed ISO dates, suburb, optional address/guest/surface/logistics, explicit clarification relevance. |
| Requested item | Original wording, corrected description, quantity/unit, category/variant, selected product and match status. |
| Catalogue product | Internal product ID; supplier SKU only if verified; name/category/variant/dimensions; unit; inclusions/exclusions. |
| Price record | Amount in integer minor units, currency, charge basis, hire rule, source URL, checked date, price-book version and verification status. |
| Business profile | Identity/branding, tax basis, hire policies, applicable service charges, discounts, quote validity and payment/security settings. Unknown settings remain explicit. |
| Quote draft/line | Quotation ID/reference/revision, fictional customer/contact details for demos, issue date, selected product/rate snapshot, quantity, chargeable units, overrides/reasons, calculated amounts and outstanding issues. |
| Review/output | Review confirmation/revision, clarification, completeness status, quotation PDF and secondary data export. |

Missing, unpriced, included, not applicable and confirmed zero are distinct states. Never turn an unknown price/quantity/fee into zero. Customer venue addresses are not mandatory for every initial quotation enquiry.

## 6. Domain, matching and pricing rules

- Do not infer quantities from guest count, invent a year, select an uncertain variant, create supplier SKUs or claim stock availability.
- Keep original text separate from corrected facts. Store full confirmed dates as ISO YYYY-MM-DD; preserve partial wording.
- Matching states remain matched, needs_confirmation and unmatched; proposed matches and human-confirmed selections must remain distinguishable.
- Clarify only relevant omissions. Missing guest count, exact address or logistics dates are not automatically requirements. Fourways asks about year, Tiffany style, tent size and tent quantity.
- Retain supplied optional values. Request missing logistics only where an explicit delivery/setup/collection requirement needs clarification; ask about guests only where equipment requirements depend on them.
- Compute prices in application code from reviewed catalogue rates/settings, not AI arithmetic or invented model prices.
- Chargeable hire units are separate from possession dates. Do not automatically multiply by calendar days between delivery and return.
- Apply documented product/package inclusions; avoid duplicate delivery, collection or setup charges.
- Support unknown/inclusive/exclusive/not-applicable tax treatment without assuming BK's registration or price basis.
- Keep booking payments and refundable security separate from hire/service charges; exact commercial/tax policy must be configured, not guessed.
- Relevant edits to quantities, products, rates, hire basis, charges, discounts or tax clear review and require regeneration of the current quotation output.
- Unpriced or commercially unresolved work is an incomplete estimate, not a complete reviewed quotation. Required settings must be reviewed before issuing a complete quotation draft; irrelevant optional details may remain blank.

## 7. Catalogue evidence and assumptions

Use BK Party Hire's published catalogue as the reference for approximately 20–30 straightforward products. Record public rates as dated published reference data, not company-confirmed operational prices or live stock.

Catalogue documentation distinguishes:

1. Published BK facts.
2. Observed practices from other named suppliers.
3. Explicit configurable prototype assumptions.
4. Unknown/conflicting information.

Never copy another supplier's policy into BK's profile as a confirmed fact. The prototype uses SharpQuote/demo identity and fictional customer details; do not present a document as officially issued by BK.

See [catalogue and pricing reference](../CATALOGUE_AND_PRICING_REFERENCE.md) for source rates and configuration requirements.

## 8. Interface and document output

- Retain the approved high-contrast design, square outer panel, curved 160px photo accent and no header demo badge.
- Use Enquiry review and From enquiry to quote-ready details.
- Preserve five-item pagination, one expanded editor, off-page issue navigation and edits across pages. Review/export covers every item.
- Cap desktop review-body height; keep confirmation outside it. Mobile uses normal page scrolling.
- Planned commercial layout: enquiry input, enquiry/product/pricing review, quotation summary/preview with clarification retained.
- PDF is the primary customer-facing output. CSV remains a secondary internal handover; native Excel and specific software integrations are deferred.
- Planned PDF: business/customer details, reference/date/validity, relevant event/hire details, priced lines, charges/discounts/tax/totals, applicable notes/terms and explicit outstanding information. Test multi-page layouts and long descriptions.
- Final messaging/document sending remains manual. A quotation is separate from a booking and from an invoice.

## 9. Technical approach

React/TypeScript/Vite/Tailwind remain approved. M-02 can use local catalogue/profile data and deterministic pricing before a backend exists. Select/pin any PDF dependency only in an approved implementation proposal.

M-03 introduces FastAPI/Pydantic and an approved server-side AI adapter. Model output is untrusted and validated. AI may suggest facts/matches; prices, charging policy and totals come from application-controlled catalogue/settings.

No database or saved quote-history service is included in the current scope. Preserve reviewed rate snapshots within a draft; do not imply persisted history across refresh. Credentials remain server-side; fictional-only demonstrations remain the default.

## 10. Verification and acceptance

- Preserve M-01's existing correctness, error recovery, copy/reset, responsive and review-invalidation checks.
- Test exact/ambiguous/unmatched catalogue requests and confirmed product corrections.
- Test amounts/rounding, units/periods, inclusions, discounts, tax modes, overrides and unknown versus zero.
- A 20-item draft retains edits across pages and exports every item.
- PDF and internal export must agree with the reviewed draft. Test incomplete estimates, multi-page breaks, long descriptions and review invalidation.
- Protect CSV against formula injection and correct quoting/newlines. Safely render untrusted text in UI/PDF.
- Test live extraction only in its assigned milestone, including malformed responses and prompt-injection data.
- Verify the complete workflow using representative fictional enquiries, including unresolved items and corrected values.

## 11. Privacy and exclusions

Use fictional enquiries/customers for demos. Public reference product/price facts are allowed when attributed and clearly distinguished from fictional data and assumptions. Real customer messages require explicit business authorization; do not log them by default.

Excluded: WhatsApp integration/automated messaging, inventory reservations/live stock synchronization, payments, invoices, confirmed booking management, delivery routing, authentication, database/CRM, subscriptions, multi-tenancy and deployment automation. Downloadable reviewed quotation drafts are now planned; full rental management is not.


## 12. Delivery order and open decisions

1. M-01: complete developer acceptance of the implemented local enquiry workflow.
2. M-02: sourced catalogue, matching, deterministic pricing, reviewed quotation PDF and secondary data export.
3. M-03: validated live AI extraction integrated with that model.
4. M-04: integrated QA, security and demonstration evidence.

Before M-02 coding: approve the exact files, catalogue subset/source snapshot, pricing assumptions, PDF library/layout, customer/profile fields, completeness rules and tests. Before M-03: choose provider/model, budget, API limits and security controls. Software-specific integrations require a separate specification.

See the development plan for task mapping and progress.
