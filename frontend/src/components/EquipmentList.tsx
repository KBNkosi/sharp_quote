import type { EquipmentItem } from '../types/workflow'
import type { ReviewIssue } from '../lib/workflow'

export const EQUIPMENT_PAGE_SIZE = 5

interface Props {
  items: EquipmentItem[]
  issues: ReviewIssue[]
  page: number
  expandedId: string | null
  busy: boolean
  onPage: (page: number) => void
  onExpand: (id: string | null) => void
  onChange: (id: string, field: keyof EquipmentItem, value: string) => void
}

export function EquipmentList({ items, issues, page, expandedId, busy, onPage, onExpand, onChange }: Props) {
  const pages = Math.max(1, Math.ceil(items.length / EQUIPMENT_PAGE_SIZE))
  const currentPage = Math.min(page, pages - 1)
  const start = currentPage * EQUIPMENT_PAGE_SIZE
  return (
    <section aria-labelledby="equipment-heading" className="mt-5">
      <h3 id="equipment-heading" tabIndex={-1} className="section-summary">Equipment · {items.length} requested items</h3>
      <p className="mt-2 text-caption text-muted-foreground">Fictional catalogue suggestions only. Expand an item to edit; no price, stock or booking is confirmed.</p>
      <ul aria-label="Requested equipment" className="mt-3 space-y-3">
        {items.slice(start, start + EQUIPMENT_PAGE_SIZE).map((item, offset) => {
          const index = start + offset + 1
          const itemIssues = issues.filter(issue => issue.itemId === item.id)
          const expanded = expandedId === item.id
          const editorId = 'editor-' + item.id
          const fields: { key: 'description' | 'category' | 'variant' | 'size' | 'notes' | 'quantity'; label: string }[] = [
            { key: 'description', label: 'Item description' }, { key: 'quantity', label: 'Quantity' },
            { key: 'category', label: 'Category' }, { key: 'variant', label: 'Style / variant' },
            ...(item.needsSize ? [{ key: 'size' as const, label: 'Tent size' }] : []), { key: 'notes', label: 'Notes' },
          ]
          return <li key={item.id} className="border border-border p-3" data-testid="equipment-item">
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:justify-between">
              <div className="w-full min-w-0 flex-1 sm:w-auto">
                <p className="text-caption font-semibold">{index}. {item.description || 'Untitled item'}</p>
                <p className="mt-1 text-caption">Quantity: {item.quantity === '' ? 'Not specified' : item.quantity} {item.unit}</p>
                {itemIssues.length > 0 && <p className="mt-1 text-caption font-medium text-warning">{itemIssues.length} {itemIssues.length === 1 ? 'detail needs' : 'details need'} attention</p>}
              </div>
              <button type="button" className="button-secondary shrink-0 px-3 py-2" disabled={busy}
                aria-expanded={expanded} aria-controls={editorId} onClick={() => onExpand(expanded ? null : item.id)}>
                {expanded ? 'Close item ' : 'Edit item '}{index}
              </button>
            </div>
            {expanded && <div id={editorId} className="mt-4 border-t border-border pt-3">
              <p className="text-caption text-muted-foreground">Original request: {item.rawDescription}</p>
              <p className="mt-1 text-caption text-muted-foreground">{item.matchStatus === 'matched' ? 'Sample catalogue match' : item.matchStatus === 'needs_confirmation' ? 'Catalogue confirmation needed' : 'No confirmed catalogue match'}{item.sku ? ' · ' + item.sku : ''}</p>
              <div className="mt-3 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                {fields.map(field => {
                  const id = 'item-' + item.id + '-' + field.key
                  return <div key={field.key} className={field.key === 'notes' || field.key === 'description' ? 'sm:col-span-2' : ''}>
                    <label htmlFor={id} className="field-label">{field.label} — item {index}</label>
                    <input id={id} className="field" value={item[field.key]} disabled={busy}
                      inputMode={field.key === 'quantity' ? 'numeric' : undefined}
                      placeholder={field.key === 'quantity' ? 'Unknown' : 'Not specified'}
                      onChange={event => onChange(item.id, field.key, event.target.value)} />
                  </div>
                })}
              </div>
            </div>}
          </li>
        })}
      </ul>
      <nav aria-label="Equipment pages" className="mt-4 border-t border-border pt-3">
        <p role="status" className="text-caption text-muted-foreground">Items {items.length ? start + 1 : 0}–{Math.min(start + EQUIPMENT_PAGE_SIZE, items.length)} of {items.length} · Page {currentPage + 1} of {pages}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className="button-secondary flex-1 px-3" aria-label="Previous equipment page" disabled={busy || currentPage === 0} onClick={() => onPage(currentPage - 1)}>Previous</button>
          <button type="button" className="button-secondary flex-1 px-3" aria-label="Next equipment page" disabled={busy || currentPage >= pages - 1} onClick={() => onPage(currentPage + 1)}>Next</button>
        </div>
      </nav>
    </section>
  )
}
