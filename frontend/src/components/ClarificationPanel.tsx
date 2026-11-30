interface Props {
  available: boolean
  value: string
  stale: boolean
  canExport: boolean
  canReset: boolean
  feedback: string
  onChange: (value: string) => void
  onRegenerate: () => void
  onCopy: () => void
  onExport: () => void
  onReset: () => void
}

export function ClarificationPanel(props: Props) {
  return (
    <section aria-labelledby="clarification-heading" className="workflow-panel">
      <h2 id="clarification-heading" className="panel-heading">Customer clarification</h2>
      <p className="mt-2 text-caption text-muted-foreground">Edit the reply, then copy it to your messaging app. Nothing is sent automatically.</p>
      <label htmlFor="clarification" className="field-label mt-5">Clarification message</label>
      <textarea id="clarification" className="field min-h-64 resize-y" rows={12} value={props.value} disabled={!props.available}
        placeholder="A suggested reply appears after sample extraction." onChange={event => props.onChange(event.target.value)} />
      {props.stale && <p role="status" className="mt-3 text-caption font-medium text-warning">Details changed. Your edited message has been kept; review it or regenerate the suggestion.</p>}
      <button type="button" className="button-secondary mt-3 w-full" disabled={!props.available} onClick={props.onRegenerate}>Regenerate suggestion</button>
      <button type="button" className="button-secondary mt-3 w-full" disabled={!props.available || !props.value.trim()} onClick={props.onCopy}>Copy message</button>
      <button type="button" className="button-primary mt-5 w-full" disabled={!props.canExport} onClick={props.onExport}>Export reviewed CSV</button>
      <p className="mt-2 text-caption text-muted-foreground">Review the captured enquiry details to enable export. Unresolved values remain flagged.</p>
      <button type="button" className="button-secondary mt-4 w-full" disabled={!props.canReset} onClick={props.onReset}>Reset enquiry</button>
      <p role="status" aria-live="polite" className="mt-4 whitespace-pre-wrap text-caption">{props.feedback}</p>
    </section>
  )
}
