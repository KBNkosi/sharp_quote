# SharpQuote
**Product Specification** | Version 0.1 — Demo MVP  
**Date:** 15 November 2026 • **Status:** Proposed build specification • **Market:** South African event equipment rental businesses

---

## 1. Product purpose
SharpQuote is a lightweight, human-reviewed enquiry-capture assistant for small and mid-sized South African event equipment rental businesses. It converts pasted customer enquiries (typically copied from WhatsApp or email) into structured, quote-ready order records. It does not generate binding quotations or confirm inventory availability in v0.1.

* **Primary buyer:** Owner or quotation administrator at a multi-item event rental business.
* **Initial commercial objective:** Demonstrate reduced manual transcription and secure interest in a fixed-scope paid implementation. The demo is not a production SaaS.

## 2. Core problem and value proposition
Customer messages mix event dates, suburbs, guest counts, equipment names, quantities, and incomplete requests. Staff may need to retype this information into spreadsheets and resolve ambiguities before preparing a quote. SharpQuote structures the enquiry, highlights missing information, and exports an editable record. 

*Note: The actual prevalence of spreadsheet-based workflows and measurable time savings must be validated through sales outcomes; neither is assumed as fact.*

## 3. User and workflow
**Single user role for v0.1:** Quotation administrator (no login, permissions, client accounts, or multi-user features).

1. Paste a fictional or consented customer enquiry into a text box.
2. Click **Extract**; receive structured event fields and item lines.
3. Review proposed catalogue matches, unresolved fields, and any model uncertainties.
4. Edit values, confirm or leave unresolved catalogue matches, and generate a clarification message.
5. Export a CSV containing one row per requested item with shared event metadata.

## 4. Functional requirements

| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-01** | Paste free-form enquiry text; enforce maximum length and nonempty input. | Must |
| **FR-02** | Extract event date, suburb/location, guest count, surface type, delivery/collection preferences, and requested equipment. | Must |
| **FR-03** | Support multiple line items with quantity, raw description, normalized category, and requested variant. | Must |
| **FR-04** | Use a small configurable sample catalogue to suggest matches; never silently invent SKUs. | Must |
| **FR-05** | Flag missing/ambiguous information, including tent size, chair style, quantities, and uncertain dates. | Must |
| **FR-06** | Allow human correction of extracted fields and item rows before export. | Must |
| **FR-07** | Generate editable clarification text; never auto-send messages. | Must |
| **FR-08** | Export a UTF-8 CSV with one row per line item and shared enquiry metadata. | Must |
| **FR-09** | Display extraction errors without losing the pasted enquiry. | Must |
| **FR-10** | Offer two or three synthetic example enquiries for demonstration. | Should |
| **FR-11** | Store sessions, sync live Google Sheets, or calculate quotes. | Out of scope |



## 5. Data specification

| Entity | Fields |
| :--- | :--- |
| **Enquiry** | `enquiry_id` (generated), `raw_message`, `captured_at`, `source` (manual paste), `extraction_status` |
| **Event** | `event_date`, `event_date_confidence`, `suburb`, `venue_address`, `guest_count`, `surface_type`, `delivery_date`, `collection_date` |
| **Line item** | `line_id`, `raw_item_text`, `category`, `product_variant`, `quantity`, `unit`, `suggested_sku`, `match_status`, `notes` |
| **Review** | `missing_fields[]`, `warnings[]`, `clarification_message`, `reviewed` flag |
| **Export** | `enquiry_id`, `event_date`, `suburb`, `venue_address`, `guest_count`, `surface_type`, `delivery_date`, `collection_date`, `raw_item_text`, `category`, `variant`, `quantity`, `unit`, `sku`, `match_status`, `notes` |



* All optional fields may be blank.
* Store dates in ISO `YYYY-MM-DD` after confirmation.
* Preserve the original customer wording alongside normalized values.
* CSV fields must be correctly quoted/escaped to prevent spreadsheet formula injection.

## 6. Extraction and validation rules
* Never fabricate missing quantities, dates, addresses, product variants, prices, or availability.
* “60 guests” is not automatically “60 chairs”; present as a suggestion only, not a confirmed line-item quantity.
* Relative dates (“next Saturday”) and dates without a year must be flagged or resolved against an explicit reference date with user confirmation.
* Catalogue matching may suggest one or more entries; ambiguous matches remain unresolved until reviewed.
* A tent requested without dimensions is incomplete; surface type matters only when relevant to the requested equipment.
* Collection date and delivery fee are not inferred from a generic 24-hour hire assumption.
* If model output is invalid, fail safely and allow retry; do not export unreviewed hallucinated values.
* No stock, price, or delivery-fee claims without an explicitly supplied business catalogue and pricing rules.

## 7. Demo interface

| Screen/section | Purpose |
| :--- | :--- |
| **Enquiry input** | Large paste field, example picker, Extract action. |
| **Review workspace** | Editable event details and item table with match status and warning indicators. |
| **Clarification panel** | Editable message addressing unresolved questions. |
| **Export action** | Download reviewed CSV and show success/error state. |



* A single responsive page with clearly separated sections is sufficient.
* Prioritize readable tables and an obvious before/after demonstration over decorative dashboards.

## 8. Technical approach
* **Proposed stack:** React frontend; Python/FastAPI API; schema-validated structured AI extraction (provider/model selected during implementation); local JSON sample catalogue; client-side or API-generated CSV.
* **Storage & security:** No database is required for the first demo. Keep API credentials server-side and avoid logging pasted messages.
* **Fallback mode:** If paid AI access is unavailable, the demo can run with a clearly labeled deterministic example mode, but must not be represented as live AI extraction.
* **Suggested endpoints:**
  * `POST /api/extract` (raw text + reference date → validated draft)
  * `GET /api/catalogue` (sample items)
* **Implementation details:** CSV export can run in the frontend after review. Use Pydantic schemas and automated tests for extraction normalization and CSV handling.

## 9. Privacy and operational safeguards
* Use entirely fictional names, phone numbers, event details, and catalogues for public demonstrations.
* Do not connect to WhatsApp accounts or ingest actual customer chats in v0.1.
* If testing real messages later, obtain business authorization and handle personal information in line with POPIA and service-provider requirements.
* Do not claim a quotation is final, a product is available, or a price is confirmed.
* Require human review before export and customer communication.

## 10. Acceptance criteria
* Given a multi-item enquiry, the demo extracts all explicitly stated item lines and event facts into editable fields.
* Given unspecified chair quantities or tent size, the demo leaves them unresolved and proposes an appropriate clarification.
* Given ambiguous catalogue terminology, the demo avoids a forced SKU match.
* The user can correct fields and export a CSV that reflects their corrections.
* CSV handles commas, quotes, multiline text, and formula-like inputs safely.
* Malformed AI responses produce a recoverable error instead of fabricated data.
* The complete example workflow can be shown in a 60–90-second sales walkthrough.

## 11. Explicit exclusions
No WhatsApp Business API integration, automated outbound messages, payment processing, inventory reservation, live stock checks, delivery routing, invoicing, final PDF quotes, multi-tenant SaaS, authentication, CRM integration, or subscriptions. These are potential paid implementation extensions only after customer interest is demonstrated.

## 12. Build and sales milestones

| Stage | Deliverable | Gate |
| :--- | :--- | :--- |
| **1. Demo** | Working extraction, review, sample catalogue, and CSV export | Pass acceptance scenarios |
| **2. Sales asset** | 60–90-second recording using fictional enquiries | Clearly demonstrates time-saving workflow without unverified claims |
| **3. Outreach** | Personalized demo outreach to 5 relevant operators, expanding to 10–15 if warranted | Track delivered messages, replies, demos requested, and paid discussions |
| **4. Paid pilot** | Client-specific catalogue and spreadsheet mapping, only with agreed scope | Written deliverables, price, and acceptance criteria |



## 13. Open decisions and assumptions
* Brand name “SharpQuote” is selected provisionally; trademark/domain availability is not verified.
* The initial R1,000–R2,500 implementation range is a hypothesis, not a validated market price.
* The sample catalogue will be fictional, with common local equipment terms (Tiffany chairs, round tables, stretch tents, linen, glassware).
* AI provider and hosting method should be chosen for low operating cost and reliable demo delivery.
* Prospect use of spreadsheets and quote turnaround times are unverified; outreach should not assert them as facts.
