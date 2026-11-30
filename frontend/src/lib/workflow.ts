import type { Draft, EquipmentItem, EventDraft, WorkflowState } from '../types/workflow'

export const MAX_ENQUIRY_LENGTH = 10000
export const initialState: WorkflowState = {
  rawMessage: '', status: 'idle', error: '', draft: null, reviewed: false,
  clarification: '', messageEdited: false, messageStale: false,
}

export function validateEnquiry(value: string) {
  if (!value.trim()) return 'Please enter an enquiry or load a fictional example.'
  if (value.length > MAX_ENQUIRY_LENGTH) return 'The enquiry must be 10,000 characters or fewer. Your text has been preserved.'
  return ''
}

function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) return false
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
}

const validCount = (value: string) => value === '' || (/^\d+$/.test(value) && Number.isSafeInteger(Number(value)))

export interface ReviewIssue { key: string; message: string; itemId?: string }

export function getValidationIssues(draft: Draft) {
  const errors: ReviewIssue[] = []
  const event = draft.event
  for (const [label, value, key] of [['Confirmed event date', event.confirmedDate, 'confirmedDate'], ['Delivery date', event.deliveryDate, 'deliveryDate'], ['Collection date', event.collectionDate, 'collectionDate']]) {
    if (value && !validDate(value)) errors.push({ key, message: `${label} must be a valid full date (YYYY-MM-DD).` })
  }
  if (!validCount(event.guestCount)) errors.push({ key: 'guest_count', message: 'Guest count must be a nonnegative whole number, or blank if unknown.' })
  draft.items.forEach((item, index) => {
    if (!validCount(item.quantity)) errors.push({ key: `invalid-quantity-${item.id}`, itemId: item.id, message: `Item ${index + 1} quantity must be a nonnegative whole number, or blank if unknown.` })
    if (!item.category.trim()) errors.push({ key: `invalid-category-${item.id}`, itemId: item.id, message: `Item ${index + 1} category must not be empty.` })
    if (!item.description.trim()) errors.push({ key: `invalid-description-${item.id}`, itemId: item.id, message: `Item ${index + 1} description must not be empty.` })
  })
  return errors
}

export const getValidationErrors = (draft: Draft) => getValidationIssues(draft).map(issue => issue.message)

export function getClarificationRelevance(draft: Draft) {
  return {
    guestCount: draft.clarificationContext?.guestCount === true,
    surface: draft.clarificationContext?.surface ?? draft.items.some(item => item.needsSize),
    venueAddress: draft.clarificationContext?.venueAddress === true,
    deliveryDate: draft.clarificationContext?.deliveryDate === true,
    collectionDate: draft.clarificationContext?.collectionDate === true,
  }
}

export function getWarnings(draft: Draft) {
  const warnings: ReviewIssue[] = []
  const add = (key: string, message: string, itemId?: string) => warnings.push({ key, message, itemId })
  const relevant = getClarificationRelevance(draft)
  if (!draft.event.confirmedDate) add('event_date', draft.event.dateWording ? `Event date “${draft.event.dateWording}” is unconfirmed; supply a full date including the year if known.` : 'Event date is not specified.')
  if (relevant.guestCount && !draft.event.guestCount) add('guest_count', 'Guest count is needed to clarify the requested equipment. Do not infer quantities from guests.')
  if (!draft.event.suburb.trim()) add('suburb', 'Suburb is not specified.')
  if (relevant.venueAddress && !draft.event.venueAddress.trim()) add('venue_address', 'The requested delivery/setup needs a venue address clarified.')
  if (relevant.surface && !draft.event.surface.trim()) add('surface', 'Setup surface needs confirmation for the requested equipment.')
  if (relevant.deliveryDate && !draft.event.deliveryDate) add('delivery_date', 'The requested delivery date needs confirmation.')
  if (relevant.collectionDate && !draft.event.collectionDate) add('collection_date', 'The requested collection date needs confirmation.')
  draft.items.forEach((item, index) => {
    const name = item.description || item.rawDescription || `Item ${index + 1}`
    if (item.quantity === '') add(`quantity-${item.id}`, `${name}: required quantity is not specified.`, item.id)
    if (item.needsVariant && !item.variant.trim()) add(`variant-${item.id}`, `${name}: exact chair style / variant needs confirmation.`, item.id)
    if (item.needsSize && !item.size.trim()) add(`size-${item.id}`, `${name}: tent size needs confirmation.`, item.id)
  })
  return warnings
}

export function generateClarification(draft: Draft) {
  const requests: string[] = []
  const event = draft.event
  const relevant = getClarificationRelevance(draft)
  if (!event.confirmedDate) requests.push(event.dateWording ? `the full event date, including the year (you mentioned ${event.dateWording})` : 'the full event date, including the year')
  if (relevant.guestCount && !event.guestCount) requests.push('the guest count needed to clarify your equipment requirements')
  if (!event.suburb.trim()) requests.push('the suburb')
  if (relevant.venueAddress && !event.venueAddress.trim()) requests.push('the venue address for your requested delivery/setup')
  if (relevant.surface && !event.surface.trim()) requests.push('the setup surface for the requested equipment')
  if (relevant.deliveryDate && !event.deliveryDate) requests.push('the date for your requested delivery')
  if (relevant.collectionDate && !event.collectionDate) requests.push('the date for your requested collection')
  draft.items.forEach(item => {
    const name = item.description || item.rawDescription
    if (item.quantity === '') requests.push(`the quantity required for ${name}`)
    if (item.needsVariant && !item.variant.trim()) requests.push(`the exact style of ${name}`)
    if (item.needsSize && !item.size.trim()) requests.push(`the size of ${name}`)
  })
  return requests.length
    ? `Thanks for your enquiry! Could you please confirm:\n${requests.map(request => `• ${request}`).join('\n')}\n\nThese details will help us prepare an accurate quotation.`
    : 'Thanks for your enquiry! We have captured your event and equipment details for quotation preparation. Please let us know if anything changes.'
}

type Action =
  | { type: 'input'; value: string }
  | { type: 'start' }
  | { type: 'success'; draft: Draft }
  | { type: 'error'; message: string }
  | { type: 'event'; field: keyof EventDraft; value: string }
  | { type: 'item'; id: string; field: keyof EquipmentItem; value: string }
  | { type: 'review'; value: boolean }
  | { type: 'message'; value: string }
  | { type: 'regenerate' }
  | { type: 'reset' }

function edited(state: WorkflowState, draft: Draft): WorkflowState {
  return { ...state, draft, reviewed: false,
    clarification: state.messageEdited ? state.clarification : generateClarification(draft),
    messageStale: state.messageEdited }
}

export function workflowReducer(state: WorkflowState, action: Action): WorkflowState {
  switch (action.type) {
    case 'input': return { ...initialState, rawMessage: action.value }
    case 'start': return { ...state, status: 'loading', error: '', reviewed: false }
    case 'error': return { ...state, status: 'error', error: action.message, reviewed: false }
    case 'success': return { ...state, rawMessage: action.draft.originalMessage, status: 'success', error: '', draft: action.draft,
      reviewed: false, clarification: generateClarification(action.draft), messageEdited: false, messageStale: false }
    case 'event': return state.draft ? edited(state, { ...state.draft, event: { ...state.draft.event, [action.field]: action.value } }) : state
    case 'item': return state.draft ? edited(state, { ...state.draft, items: state.draft.items.map(item => {
      if (item.id !== action.id) return item
      const identityChanged = ['category', 'variant', 'description', 'size'].includes(action.field) && item[action.field] !== action.value
      return { ...item, [action.field]: action.value, ...(identityChanged ? { sku: '', matchStatus: 'unmatched' as const } : {}) }
    }) }) : state
    case 'review': return { ...state, reviewed: action.value && !!state.draft && !getValidationErrors(state.draft).length }
    case 'message': return { ...state, clarification: action.value, messageEdited: true }
    case 'regenerate': return state.draft ? { ...state, clarification: generateClarification(state.draft), messageEdited: false, messageStale: false } : state
    case 'reset': return { ...initialState }
  }
}
