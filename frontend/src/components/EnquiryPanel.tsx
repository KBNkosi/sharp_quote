import { samples } from '../data/sampleEnquiries'
import { MAX_ENQUIRY_LENGTH } from '../lib/workflow'

interface Props {
  value: string
  loading: boolean
  error: string
  onChange: (value: string) => void
  onExample: (value: string) => void
  onExtract: () => void
}

export function EnquiryPanel({ value, loading, error, onChange, onExample, onExtract }: Props) {
  return (
    <section aria-labelledby="enquiry-heading" className="workflow-panel">
      <h2 id="enquiry-heading" className="panel-heading">Customer enquiry</h2>
      <p className="mt-2 text-caption text-muted-foreground">Paste the customer's WhatsApp or email message.</p>
      <p id="sample-mode" className="mt-4 border-l-4 border-primary bg-accent p-3 text-caption font-medium text-accent-foreground">
        Sample mode — simulated extraction. Only the fictional examples below are supported. No message is sent to AI.
      </p>
      <label htmlFor="example" className="field-label mt-4">Fictional example</label>
      <select id="example" className="field" value="" disabled={loading}
        onChange={event => { const sample = samples.find(item => item.id === event.target.value); if (sample) onExample(sample.message) }}>
        <option value="">Choose an example to load…</option>
        {samples.map(sample => <option key={sample.id} value={sample.id}>{sample.name}</option>)}
      </select>
      <label htmlFor="enquiry" className="field-label mt-4">Enquiry message</label>
      <textarea id="enquiry" className="field min-h-64 resize-y" rows={10} value={value} disabled={loading}
        aria-describedby={`sample-mode enquiry-count${error ? ' enquiry-error' : ''}`}
        aria-invalid={!!error} onChange={event => onChange(event.target.value)} />
      <p id="enquiry-count" className="mt-1 text-caption text-muted-foreground">{value.length.toLocaleString()} / {MAX_ENQUIRY_LENGTH.toLocaleString()} characters</p>
      {error && <p id="enquiry-error" role="alert" className="mt-3 text-caption font-medium text-destructive">{error}</p>}
      <button type="button" className="button-primary mt-5 w-full" disabled={loading} aria-busy={loading} onClick={onExtract}>
        {loading ? 'Loading simulated result…' : 'Extract sample enquiry'}
      </button>
    </section>
  )
}
