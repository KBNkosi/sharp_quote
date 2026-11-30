# SharpQuote — Catalogue and Pricing Reference

**Source checked:** 30 November 2026
**Application status:** Reference catalogue and pricing are planned for M-02.

## Catalogue source

Use [BK Party Hire's published 2026–2027 price list](https://bkpartyhire.co.za/price-list/) for the initial reference catalogue of approximately 20–30 products. Store each record's source URL, checked date and price-book version.

| Product | Published amount |
|---|---:|
| White Tiffany chair | R35 |
| Gold Tiffany chair | R35 |
| Clear Tiffany chair | R45 |
| White cross-back chair | R65 |
| 1.8m round table, 10-seater | R120 |
| Steel trestle table | R60 |
| Dinner plate | R5 |
| Wine glass | R6 |

These are dated published reference amounts. They do not confirm current availability or final quotation prices.

The price list includes delivery, collection and setup within Johannesburg for specified waterproof tents, while stage delivery is excluded. Record inclusions per product.

## Catalogue records

Each product/rate requires:

- Internal product ID and supplier SKU only where verified.
- Product name, category, variant, dimensions and unit.
- Rate in integer minor units, currency and charging basis.
- Product-specific inclusions and exclusions.
- Source URL, checked date, version and verification status.

Keep ambiguous variants, unknown quantities and missing rates unresolved until confirmed. Preserve reviewed rate snapshots within the current draft.

## Configurable pricing policies

The reference data does not establish BK's general hire period, VAT basis, standard delivery tariff, deposits or quotation validity. Keep these settings explicit and configurable.

- Separate possession dates from chargeable hire units.
- Distinguish unknown, unpriced, included, not applicable and confirmed zero.
- Record manual charges and rate overrides with reasons.
- Keep booking payments and refundable security separate from rental charges.
- Calculate prices and totals deterministically in application code.
- Mark drafts with unresolved required commercial details as incomplete estimates.

Use a separate demonstration profile for selected policy assumptions. Do not present another supplier's policies as BK's. Prototype documents use SharpQuote/demo identity and fictional customer details.

## Output

The planned customer-facing output is a reviewed quotation preview/PDF. CSV remains available for structured internal export. Relevant edits invalidate review; screen, PDF and data export must reflect the same reviewed revision.

See the [product specification](SharpQuote_Developer_Handoff/SharpQuote_Product_Specification.md) and [development plan](DEVELOPMENT_PLAN.md).
