import type { Draft } from '../types/workflow'
import { getValidationErrors, getWarnings } from './workflow'

export function csvCell(value: string) {
  const safe = /^[\s\uFEFF]*[=+\-@]/u.test(value) ? `'${value}` : value
  return `"${safe.replace(/"/g, '""')}"`
}

export function createCsv(draft: Draft, reviewed: boolean) {
  if (!reviewed) throw new Error('Review the extracted details before exporting.')
  if (getValidationErrors(draft).length) throw new Error('Correct invalid fields before exporting.')
  const event = draft.event
  const headers = ['enquiry_id', 'event_date', 'event_date_confirmed', 'suburb', 'venue_address', 'guest_count', 'surface_type', 'delivery_date', 'collection_date', 'raw_item_text', 'category', 'variant', 'quantity', 'unit', 'sku', 'match_status', 'notes', 'unresolved_fields', 'reviewed', 'event_date_raw', 'tent_size', 'item_description']
  const unresolved = getWarnings(draft).map(warning => warning.key).join('; ')
  const rows = draft.items.map(item => [draft.enquiryId, event.confirmedDate, String(!!event.confirmedDate), event.suburb,
    event.venueAddress, event.guestCount, event.surface, event.deliveryDate, event.collectionDate,
    item.rawDescription, item.category, item.variant, item.quantity, item.unit, item.sku, item.matchStatus,
    item.notes, unresolved, 'true', event.dateWording, item.size, item.description])
  return '\uFEFF' + [headers, ...rows].map(row => row.map(csvCell).join(',')).join('\r\n') + '\r\n'
}
