// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { samples } from '../data/sampleEnquiries'
import { initialState, workflowReducer, getWarnings, getValidationErrors, validateEnquiry, generateClarification } from './workflow'

describe('workflow correctness', () => {
  it('preserves unknown year, quantity, style and guest count in the Fourways sample', () => {
    const draft = structuredClone(samples[0].draft)
    expect(draft.event.confirmedDate).toBe('')
    expect(draft.event.guestCount).toBe('')
    expect(draft.items[2].quantity).toBe('')
    expect(getWarnings(draft).map(warning => warning.key)).toEqual(expect.arrayContaining([
      'event_date', 'variant-1', 'size-3', 'quantity-3',
    ]))
    expect(getValidationErrors(draft)).toEqual([])
    expect(getWarnings(draft)).toHaveLength(4)
    const reply = generateClarification(draft)
    expect(reply).not.toMatch(/venue address|delivery|collection|guest count|prepare your order/i)
    expect(reply).toMatch(/year/)
    expect(reply).toMatch(/exact style/)
    expect(reply).toMatch(/size of stretch tent/)
    expect(reply).toMatch(/quantity required for stretch tent/)
  })

  it('invalidates review on edits and preserves a customised message for regeneration', () => {
    let state = workflowReducer(initialState, { type: 'success', draft: structuredClone(samples[0].draft) })
    state = workflowReducer(state, { type: 'message', value: 'My custom reply' })
    state = workflowReducer(state, { type: 'review', value: true })
    expect(state.reviewed).toBe(true)
    state = workflowReducer(state, { type: 'item', id: '1', field: 'quantity', value: '45' })
    expect(state.reviewed).toBe(false)
    expect(state.clarification).toBe('My custom reply')
    expect(state.messageStale).toBe(true)
    expect(state.draft?.originalMessage).toBe(samples[0].message)
  })

  it('rejects malformed dates and negative/fractional counts without converting blanks to zero', () => {
    const draft = structuredClone(samples[0].draft)
    draft.event.confirmedDate = '2026-02-30'
    draft.event.guestCount = '-2'
    draft.items[0].quantity = '1.5'
    expect(getValidationErrors(draft)).toHaveLength(3)
    draft.event.confirmedDate = '2028-02-29'
    draft.event.guestCount = '0'
    draft.items[0].quantity = ''
    expect(getValidationErrors(draft)).toEqual([])
    expect(draft.items[0].quantity).toBe('')
  })

  it('blocks review of invalid values and clears previous results when enquiry changes', () => {
    let state = workflowReducer(initialState, { type: 'success', draft: structuredClone(samples[0].draft) })
    state = workflowReducer(state, { type: 'item', id: '1', field: 'quantity', value: '-1' })
    state = workflowReducer(state, { type: 'review', value: true })
    expect(state.reviewed).toBe(false)
    state = workflowReducer(state, { type: 'input', value: 'Different enquiry' })
    expect(state.draft).toBeNull()
    expect(state.rawMessage).toBe('Different enquiry')
  })

  it('validates enquiry input without truncating the original', () => {
    expect(validateEnquiry('  ')).toMatch(/enter/i)
    expect(validateEnquiry('x'.repeat(10001))).toMatch(/10,000/)
    const state = workflowReducer(initialState, { type: 'input', value: 'x'.repeat(10001) })
    expect(state.rawMessage).toHaveLength(10001)
  })

  it('clears a stale catalogue suggestion when equipment identity is changed', () => {
    let state = workflowReducer(initialState, { type: 'success', draft: structuredClone(samples[0].draft) })
    state = workflowReducer(state, { type: 'item', id: '2', field: 'description', value: 'Rectangular tables' })
    expect(state.draft?.items[1]).toMatchObject({ sku: '', matchStatus: 'unmatched', rawDescription: '5 round tables', description: 'Rectangular tables' })
  })

  it('asks about logistics only when the enquiry explicitly requires those details', () => {
    const draft = structuredClone(samples[0].draft)
    draft.clarificationContext = { venueAddress: true, deliveryDate: true, collectionDate: true }
    const reply = generateClarification(draft)
    expect(reply).toMatch(/venue address for your requested delivery/)
    expect(reply).toMatch(/date for your requested delivery/)
    expect(reply).toMatch(/date for your requested collection/)
    expect(getWarnings(draft).map(issue => issue.key)).toEqual(expect.arrayContaining(['venue_address', 'delivery_date', 'collection_date']))
    draft.event.venueAddress = 'Fictional venue'
    draft.event.deliveryDate = '2026-12-01'
    draft.event.collectionDate = '2026-12-02'
    expect(generateClarification(draft)).not.toMatch(/venue address|requested delivery|requested collection/)
  })

  it('does not ask for guests or surface when explicit chair quantities already describe the enquiry', () => {
    const draft = structuredClone(samples[1].draft)
    draft.event.guestCount = ''
    draft.event.surface = ''
    expect(generateClarification(draft)).not.toMatch(/guest count|setup surface/)
    draft.clarificationContext = { guestCount: true, surface: true }
    expect(generateClarification(draft)).toMatch(/guest count/)
    expect(generateClarification(draft)).toMatch(/setup surface/)
  })

  it('asks about an unknown setup surface for a tent but preserves unknown guest count without guessing', () => {
    const draft = structuredClone(samples[0].draft)
    draft.event.surface = ''
    expect(generateClarification(draft)).toMatch(/setup surface/)
    expect(draft.event.guestCount).toBe('')
  })
})
