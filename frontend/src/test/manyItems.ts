import { samples } from '../data/sampleEnquiries'
import type { SampleEnquiry } from '../types/workflow'

// Test fixture only: never offered as a supported application sample.
export function makeManyItemsSample(count = 20): SampleEnquiry {
  const source = structuredClone(samples[1])
  const message = 'Fictional quotation enquiry containing ' + count + ' equipment lines for layout and export testing.'
  return {
    id: 'many-items', name: 'Many items — test fixture', message,
    draft: {
      ...source.draft, enquiryId: 'sample-many-items', originalMessage: message,
      items: Array.from({ length: count }, (_, index) => ({
        ...source.draft.items[0], id: 'many-' + (index + 1),
        rawDescription: 'Original sample equipment ' + (index + 1), description: 'Sample equipment ' + (index + 1),
        quantity: index === 17 ? '' : String(index + 1), sku: '', matchStatus: 'unmatched' as const,
        variant: '', needsSize: false, needsVariant: false, notes: '',
      })),
    },
  }
}
