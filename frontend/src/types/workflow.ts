export interface EventDraft {
  dateWording: string
  confirmedDate: string
  suburb: string
  venueAddress: string
  guestCount: string
  surface: string
  deliveryDate: string
  collectionDate: string
}

export interface EquipmentItem {
  id: string
  rawDescription: string
  description: string
  category: string
  variant: string
  quantity: string
  unit: string
  sku: string
  matchStatus: 'matched' | 'needs_confirmation' | 'unmatched'
  notes: string
  needsVariant: boolean
  needsSize: boolean
  size: string
}

export interface Draft {
  enquiryId: string
  originalMessage: string
  event: EventDraft
  items: EquipmentItem[]
  // Explicit requirements from the enquiry; an absent optional field is not a request.
  clarificationContext?: Partial<Record<'guestCount' | 'surface' | 'venueAddress' | 'deliveryDate' | 'collectionDate', boolean>>
}

export interface SampleEnquiry {
  id: string
  name: string
  message: string
  draft: Draft
}

export interface WorkflowState {
  rawMessage: string
  status: 'idle' | 'loading' | 'success' | 'error'
  error: string
  draft: Draft | null
  reviewed: boolean
  clarification: string
  messageEdited: boolean
  messageStale: boolean
}
