import type { EventDraft, EquipmentItem, SampleEnquiry } from '../types/workflow'

const emptyEvent: EventDraft = {
  dateWording: '', confirmedDate: '', suburb: '', venueAddress: '', guestCount: '',
  surface: '', deliveryDate: '', collectionDate: '',
}

function item(id: string, rawDescription: string, category: string, quantity: string,
  extra: Partial<EquipmentItem> = {}): EquipmentItem {
  return { id, rawDescription, description: rawDescription.replace(/^(?:\d+|a|an)\s+/i, ''), category, quantity, variant: '', unit: 'each', sku: '',
    matchStatus: 'unmatched', notes: '', needsVariant: false, needsSize: false, size: '', ...extra }
}

const fourways = 'Hi, I need 50 Tiffany chairs, 5 round tables and a stretch tent for a birthday party in Fourways on 28 November. Setup is on grass.'
const complete = 'Please supply 20 white folding chairs and 2 round tables for 20 guests at 12 Example Lane, Rosebank on 12 December 2026. Setup is indoors. Deliver on 11 December 2026 and collect on 13 December 2026.'
const incomplete = 'Could you help with cocktail tables and bar stools for an event in Sandton? We have not decided the date or quantities yet.'

export const samples: SampleEnquiry[] = [
  { id: 'fourways', name: 'Fourways birthday — missing details', message: fourways,
    draft: { enquiryId: 'sample-fourways', originalMessage: fourways,
      event: { ...emptyEvent, dateWording: '28 November', suburb: 'Fourways', surface: 'Grass' },
      items: [
        item('1', '50 Tiffany chairs', 'chairs', '50', { needsVariant: true, matchStatus: 'needs_confirmation', notes: 'Confirm exact Tiffany chair style.' }),
        item('2', '5 round tables', 'tables', '5', { variant: 'Round', sku: 'DEMO-TBL-RND', matchStatus: 'matched', notes: 'Fictional sample catalogue match; review before export.' }),
        item('3', 'a stretch tent', 'tents', '', { variant: 'Stretch', needsSize: true, matchStatus: 'needs_confirmation' }),
      ] } },
  { id: 'rosebank', name: 'Rosebank gathering — complete details', message: complete,
    draft: { enquiryId: 'sample-rosebank', originalMessage: complete,
      clarificationContext: { venueAddress: true, deliveryDate: true, collectionDate: true },
      event: { ...emptyEvent, dateWording: '12 December 2026', confirmedDate: '2026-12-12', suburb: 'Rosebank',
        venueAddress: '12 Example Lane', guestCount: '20', surface: 'Indoors', deliveryDate: '2026-12-11', collectionDate: '2026-12-13' },
      items: [
        item('1', '20 white folding chairs', 'chairs', '20', { variant: 'White folding' }),
        item('2', '2 round tables', 'tables', '2', { variant: 'Round', sku: 'DEMO-TBL-RND', matchStatus: 'matched' }),
      ] } },
  { id: 'sandton', name: 'Sandton event — unknown quantities', message: incomplete,
    draft: { enquiryId: 'sample-sandton', originalMessage: incomplete,
      event: { ...emptyEvent, suburb: 'Sandton' },
      items: [item('1', 'cocktail tables', 'tables', '', { variant: 'Cocktail' }), item('2', 'bar stools', 'chairs', '', { variant: 'Bar stool' })] } },
]
