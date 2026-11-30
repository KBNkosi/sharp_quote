import { useState } from 'react'
import type { Draft, EquipmentItem, EventDraft } from '../types/workflow'
import { getClarificationRelevance, getValidationIssues, getWarnings } from '../lib/workflow'
import type { ReviewIssue } from '../lib/workflow'
import { EquipmentList, EQUIPMENT_PAGE_SIZE } from './EquipmentList'

interface Props {
  draft: Draft | null
  reviewed: boolean
  busy?: boolean
  onEvent: (field: keyof EventDraft, value: string) => void
  onItem: (id: string, field: keyof EquipmentItem, value: string) => void
  onReview: (value: boolean) => void
}

interface Field { key: keyof EventDraft; label: string; count?: boolean; date?: boolean }

const coreFields: Field[] = [
  { key: 'dateWording', label: 'Event date wording' },
  { key: 'confirmedDate', label: 'Confirmed event date', date: true },
  { key: 'suburb', label: 'Suburb' },
  { key: 'surface', label: 'Setup surface' },
]
const optionalFields: Field[] = [
  { key: 'guestCount', label: 'Guest count', count: true },
  { key: 'venueAddress', label: 'Venue address' },
  { key: 'deliveryDate', label: 'Delivery date', date: true },
  { key: 'collectionDate', label: 'Collection date', date: true },
]

export function ReviewWorkspace({ draft, reviewed, busy = false, onEvent, onItem, onReview }: Props) {
  const [page, setPage] = useState(0)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [eventOpen, setEventOpen] = useState(true)
  const [optionalOpen, setOptionalOpen] = useState(() => {
    if (!draft) return false
    const relevant = getClarificationRelevance(draft)
    return optionalFields.some(field => !!draft.event[field.key] || relevant[field.key as keyof typeof relevant])
  })
  const errors = draft ? getValidationIssues(draft) : []
  const warnings = draft ? getWarnings(draft) : []

  function focusAfterRender(id: string) {
    window.requestAnimationFrame(() => document.getElementById(id)?.focus())
  }

  function showIssue(issue: ReviewIssue) {
    if (!draft) return
    if (issue.itemId) {
      const index = draft.items.findIndex(item => item.id === issue.itemId)
      if (index < 0) return
      setPage(Math.floor(index / EQUIPMENT_PAGE_SIZE))
      setExpandedId(issue.itemId)
      focusAfterRender('item-' + issue.itemId + (issue.key.includes('quantity') ? '-quantity' : '-description'))
    } else {
      const targets: Record<string, keyof EventDraft> = {
        event_date: 'confirmedDate', confirmedDate: 'confirmedDate', suburb: 'suburb',
        guest_count: 'guestCount', venue_address: 'venueAddress', surface: 'surface',
        delivery_date: 'deliveryDate', deliveryDate: 'deliveryDate',
        collection_date: 'collectionDate', collectionDate: 'collectionDate',
      }
      const field = targets[issue.key]
      if (!field) return
      if (optionalFields.some(item => item.key === field)) setOptionalOpen(true)
      else setEventOpen(true)
      focusAfterRender('event-' + field)
    }
  }

  function renderField(field: Field) {
    if (!draft) return null
    return <div key={field.key}>
      <label htmlFor={'event-' + field.key} className="field-label">{field.label}</label>
      <input id={'event-' + field.key} className="field" value={draft.event[field.key]} disabled={busy}
        placeholder={field.date ? 'YYYY-MM-DD, if known' : 'Not specified'}
        inputMode={field.count ? 'numeric' : undefined}
        aria-describedby={field.date ? 'date-help' : undefined}
        onChange={event => onEvent(field.key, event.target.value)} />
    </div>
  }

  return (
    <section aria-labelledby="review-heading" className="workflow-panel min-w-0" data-testid="review-workspace">
      <h2 id="review-heading" className="panel-heading">Enquiry review</h2>
      <p className="mt-2 text-caption text-muted-foreground">Check the captured details for quotation preparation.</p>
      {!draft ? <p className="mt-8 border border-dashed border-border p-5 text-muted-foreground">Extract a fictional sample to review enquiry details and requested equipment here.</p> : <>
        <div role="region" aria-label="Enquiry details and equipment" tabIndex={0}
          className="mt-4 min-w-0 xl:max-h-[min(65dvh,44rem)] xl:overflow-y-auto xl:pr-3"
          data-testid="review-body">
          <p className="text-caption font-medium text-primary">Simulated sample result — not live AI extraction</p>
          <details open={eventOpen} onToggle={event => setEventOpen(event.currentTarget.open)} className="mt-3">
            <summary className="section-summary">Enquiry details</summary>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {coreFields.map(renderField)}
            </div>
            <p id="date-help" className="mt-3 text-caption text-muted-foreground">Full dates use YYYY-MM-DD. Leave unknown values blank; a date without a year remains unconfirmed.</p>
          </details>
          <details open={optionalOpen} onToggle={event => setOptionalOpen(event.currentTarget.open)} className="mt-3">
            <summary className="section-summary">Additional details (optional)</summary>
            <p className="mt-2 text-caption text-muted-foreground">Capture supplied logistics and guest details. Missing optional information does not automatically need clarification.</p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">{optionalFields.map(renderField)}</div>
          </details>
          <EquipmentList items={draft.items} issues={[...warnings, ...errors]} page={page} expandedId={expandedId} busy={busy}
            onPage={value => { setPage(value); setExpandedId(null); focusAfterRender('equipment-heading') }}
            onExpand={setExpandedId} onChange={onItem} />
          {errors.length > 0 && <div role="alert" className="mt-4 border border-destructive p-3 text-caption text-destructive">
            <p className="font-semibold">Correct invalid fields before review</p>
            <ul className="mt-2 space-y-2">{errors.map(issue => <li key={issue.key}>
              <button type="button" className="min-h-11 text-left underline underline-offset-2" onClick={() => showIssue(issue)}>{issue.message}</button>
            </li>)}</ul>
          </div>}
          <details className="mt-4 border-l-4 border-warning bg-accent p-3 text-caption">
            <summary className="min-h-11 cursor-pointer py-2 font-semibold text-warning">{warnings.length ? warnings.length + (warnings.length === 1 ? ' detail needs clarification' : ' details need clarification') : 'No clarification questions needed'}</summary>
            <ul className="mt-2 space-y-2">{warnings.map(issue => <li key={issue.key}>
              <button type="button" className="min-h-11 text-left underline underline-offset-2" onClick={() => showIssue(issue)}>{issue.message}</button>
            </li>)}</ul>
            <p className="mt-2">Unresolved fields may remain blank in a reviewed enquiry export.</p>
          </details>
          <details className="mt-4"><summary className="section-summary">Original enquiry</summary><p className="mt-3 whitespace-pre-wrap text-caption">{draft.originalMessage}</p></details>
        </div>
        <div className="mt-4 border-t border-border pt-3" data-testid="review-footer">
          <label className="flex min-h-11 cursor-pointer items-start gap-3 py-2 font-medium">
            <input type="checkbox" className="mt-1 size-5 shrink-0 accent-primary" checked={reviewed} disabled={busy || errors.length > 0} onChange={event => onReview(event.target.checked)} />
            <span>I have reviewed all {draft.items.length} requested items and the enquiry details, including unresolved fields.</span>
          </label>
          <p role="status" className="mt-2 text-caption text-muted-foreground">{reviewed ? 'Enquiry reviewed — export is enabled.' : 'Review required. Changing captured values clears your review.'}</p>
          <p className="mt-2 text-caption text-muted-foreground">Review confirms captured information. It does not create an order or booking.</p>
        </div>
      </>}
    </section>
  )
}
