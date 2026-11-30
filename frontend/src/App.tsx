import { useReducer, useRef, useState } from 'react'
import eventHirePhoto from './assets/event-hire.png'
import { AppHeader } from './components/AppHeader'
import { IntroHero } from './components/IntroHero'
import { EnquiryPanel } from './components/EnquiryPanel'
import { ReviewWorkspace } from './components/ReviewWorkspace'
import { ClarificationPanel } from './components/ClarificationPanel'
import { initialState, workflowReducer, validateEnquiry, getValidationErrors } from './lib/workflow'
import { extractSample } from './lib/sampleExtraction'
import { createCsv } from './lib/csv'

function App() {
  const [state, dispatch] = useReducer(workflowReducer, initialState)
  const [feedback, setFeedback] = useState('')
  const requestId = useRef(0)
  const loading = state.status === 'loading'
  const changeInput = (value: string) => {
    if (state.draft && !window.confirm('Changing the enquiry will discard extracted details and your edits. Continue?')) return
    requestId.current++
    setFeedback('')
    dispatch({ type: 'input', value })
  }
  const loadExample = (value: string) => {
    if ((state.rawMessage || state.draft) && !window.confirm('Replace the current enquiry and discard any edits?')) return
    requestId.current++
    setFeedback('')
    dispatch({ type: 'input', value })
  }
  const extract = async () => {
    if (loading) return
    const validation = validateEnquiry(state.rawMessage)
    if (validation) { dispatch({ type: 'error', message: validation }); return }
    if (state.draft && !window.confirm('Extracting again will replace the current results and edits. Continue?')) return
    const id = ++requestId.current
    setFeedback('')
    dispatch({ type: 'start' })
    try {
      const draft = await extractSample(state.rawMessage)
      if (id === requestId.current) dispatch({ type: 'success', draft })
    } catch (error) {
      if (id === requestId.current) dispatch({ type: 'error', message: error instanceof Error ? error.message : 'Sample extraction failed. Your text is preserved; please retry.' })
    }
  }
  const copy = async () => {
    const id = requestId.current
    const message = state.clarification
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable')
      await navigator.clipboard.writeText(message)
      if (id === requestId.current) setFeedback('Message copied. Nothing was sent.')
    } catch {
      if (id === requestId.current) setFeedback('Could not copy automatically. Select the clarification text and copy it manually.')
    }
  }
  const download = () => {
    if (!state.draft) return
    let url = ''
    try {
      const csv = createCsv(state.draft, state.reviewed)
      url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
      const link = document.createElement('a')
      link.href = url
      link.download = `${state.draft.enquiryId}-reviewed.csv`
      document.body.append(link)
      link.click()
      link.remove()
      setFeedback('CSV download started. Unresolved fields remain blank and flagged.')
    } catch {
      setFeedback('Could not export the CSV. Check your review and field values, then try again. Your details are preserved.')
    } finally {
      if (url) window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    }
  }
  const reset = () => {
    if (!window.confirm('Discard this enquiry, extracted details and edited message?')) return
    requestId.current++
    dispatch({ type: 'reset' })
    setFeedback('Enquiry cleared.')
  }
  return (
    <>
      <a
        href="#main-content"
        className="fixed top-4 left-4 z-50 -translate-y-24 rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="mx-auto max-w-[96rem] px-4 py-8 sm:px-8 lg:py-16">
        <div className="relative isolate overflow-hidden border border-border bg-card text-card-foreground shadow-sm">
          <img
            src={eventHirePhoto}
            alt=""
            aria-hidden="true"
            className="absolute inset-y-0 left-0 hidden h-full w-40 rounded-r-[50%] object-cover object-center lg:block"
          />
          <div className="relative lg:ml-40">
            <AppHeader />
            <main
              id="main-content"
              tabIndex={-1}
              className="min-h-80 pb-10 focus-visible:-outline-offset-4 lg:min-h-96"
            >
              <IntroHero />
              <div className="grid min-w-0 grid-cols-1 items-start gap-5 px-4 pb-4 sm:px-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)_minmax(0,1fr)]">
                <EnquiryPanel value={state.rawMessage} loading={loading} error={state.error}
                  onChange={changeInput} onExample={loadExample} onExtract={() => void extract()} />
                <ReviewWorkspace key={state.draft?.enquiryId ?? 'empty'} draft={state.draft} reviewed={state.reviewed} busy={loading}
                  onEvent={(field, value) => { setFeedback(''); dispatch({ type: 'event', field, value }) }}
                  onItem={(id, field, value) => { setFeedback(''); dispatch({ type: 'item', id, field, value }) }}
                  onReview={value => dispatch({ type: 'review', value })} />
                <ClarificationPanel available={!!state.draft && !loading} value={state.clarification} stale={state.messageStale}
                  canExport={!!state.draft && state.reviewed && !loading && !getValidationErrors(state.draft).length}
                  canReset={!!state.rawMessage || !!state.draft} feedback={feedback}
                  onChange={value => { setFeedback(''); dispatch({ type: 'message', value }) }}
                  onRegenerate={() => { if (!state.messageEdited || window.confirm('Replace your edited clarification with a new suggestion?')) { setFeedback(''); dispatch({ type: 'regenerate' }) } }}
                  onCopy={() => void copy()} onExport={download} onReset={reset} />
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
