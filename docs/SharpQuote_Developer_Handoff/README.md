# SharpQuote Developer Handoff — v0.3

**Visual direction:** High-contrast warm editorial, with light surfaces, dark readable typography, terracotta accents, an orange curved wordmark underline and event photography.

## Contents
- [SharpQuote_Product_Specification.md](SharpQuote_Product_Specification.md) — functional product specification.
- [DEVELOPER_HANDOFF.md](DEVELOPER_HANDOFF.md) — UI design system, responsive behavior, components, states, proposed API, CSV rules, test scenarios and local build order.
- [Design reference](<assets/SharpQuote Event Quote Assistant Dashboard.png>) — approved standalone visual reference (desktop and mobile).
- [Extraction response](examples/extraction_response.json) — synthetic example of structured extraction, including unresolved information.
- [Sample catalogue](examples/sample_catalogue.json) — fictional fixture for the sample workflow.
- [Catalogue and pricing reference](../CATALOGUE_AND_PRICING_REFERENCE.md) — published rates, provenance and configurable policies.

## Starting point
SQ-001–SQ-005 are verified. M-01's local enquiry/sample/clarification/CSV workflow is implemented and pending developer acceptance. The next planned delivery is M-02: sourced reference catalogue, matching, deterministic pricing and quotation-draft PDF; M-03 then adds live extraction. Both are planned. See [the development plan](../DEVELOPMENT_PLAN.md).

Use fictional enquiries/customers. Public reference catalogue facts require attribution and must not be confused with company-confirmed prices or demo policy assumptions. Enquiries and reviewed quotations do not create bookings.

## Important distinction
The mockup visually shows 28 November, but the customer's message omits a year. The structured fixture intentionally keeps the normalized date unconfirmed. The functional product specification takes precedence over decorative mockup shortcuts. Use the current enquiry terminology and omit the header demo badge. The mockup and original sample JSON are references, not evidence that new pricing/PDF capabilities exist.
