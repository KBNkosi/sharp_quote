import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import * as extraction from './lib/sampleExtraction'
import { makeManyItemsSample } from './test/manyItems'

describe('App', () => {
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals() })
  it('renders the product header and the introduction as the main heading', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'From enquiry to quote-ready details',
      }),
    ).toBeInTheDocument()

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    const header = screen.getByRole('banner')
    expect(header).toHaveTextContent('SharpQuote')
    expect(header).toHaveTextContent('Event Equipment Hire Enquiry Assistant')
    expect(screen.getByText(/into structured enquiry details, highlight missing information and prepare a reply/)).toBeInTheDocument()
    expect(screen.queryByText(/Demo \(v0\.1\)/)).not.toBeInTheDocument()
  })

  it('includes a local decorative event photograph outside the accessible content', () => {
    const { container } = render(<App />)

    const photo = container.querySelector('img')
    expect(photo).toHaveAttribute('src', expect.stringContaining('event-hire.png'))
    expect(photo).toHaveAttribute('alt', '')
    expect(photo).toHaveAttribute('aria-hidden', 'true')
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('provides a skip link to the focusable main content', () => {
    render(<App />)

    const skipLink = screen.getByRole('link', { name: 'Skip to content' })
    const main = screen.getByRole('main')

    expect(skipLink).toHaveAttribute('href', `#${main.id}`)
    expect(main.id).not.toBe('')
    expect(main).toHaveAttribute('tabindex', '-1')
  })

  it('starts empty and only shows results after explicit simulated extraction', async () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Customer enquiry' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Enquiry review' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Customer clarification' })).toBeInTheDocument()
    expect(screen.getByText(/Review the captured enquiry details to enable export/)).toBeInTheDocument()
    expect(screen.queryByLabelText('Guest count')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Export reviewed CSV' })).toBeDisabled()
    fireEvent.change(screen.getByLabelText('Fictional example'), { target: { value: 'fourways' } })
    expect(screen.queryByLabelText('Guest count')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Extract sample enquiry' }))
    expect(await screen.findByLabelText('Guest count')).toHaveValue('')
    expect(screen.getByLabelText('Confirmed event date')).toHaveValue('')
    expect(screen.getByText('Additional details (optional)').closest('details')).not.toHaveAttribute('open')
    fireEvent.click(screen.getByRole('button', { name: 'Edit item 3' }))
    expect(screen.getByLabelText('Quantity — item 3')).toHaveValue('')
    fireEvent.click(screen.getByRole('checkbox', { name: /I have reviewed/ }))
    expect(screen.getByRole('button', { name: 'Export reviewed CSV' })).toBeEnabled()
    fireEvent.click(screen.getByRole('button', { name: 'Edit item 1' }))
    fireEvent.change(screen.getByLabelText('Quantity — item 1'), { target: { value: '45' } })
    expect(screen.getByRole('button', { name: 'Export reviewed CSV' })).toBeDisabled()
    expect(screen.getByRole('checkbox')).not.toBeChecked()
  })

  it('reports clipboard failure without erasing the editable message', async () => {
    vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn().mockRejectedValue(new Error('Permission denied')) } })
    render(<App />)
    fireEvent.change(screen.getByLabelText('Fictional example'), { target: { value: 'fourways' } })
    fireEvent.click(screen.getByRole('button', { name: 'Extract sample enquiry' }))
    const message = await screen.findByLabelText('Guest count')
    expect(message).toBeInTheDocument()
    fireEvent.change(screen.getByLabelText('Clarification message'), { target: { value: 'My edited reply' } })
    fireEvent.click(screen.getByRole('button', { name: 'Copy message' }))
    await waitFor(() => expect(screen.getByText(/Could not copy automatically/)).toBeInTheDocument())
    expect(screen.getByLabelText('Clarification message')).toHaveValue('My edited reply')
  })

  it('preserves text on validation failure and cancelled reset', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false)
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Extract sample enquiry' }))
    expect(screen.getByRole('alert')).toHaveTextContent(/enter an enquiry/i)
    fireEvent.change(screen.getByLabelText('Enquiry message'), { target: { value: 'An unsupported message' } })
    fireEvent.click(screen.getByRole('button', { name: 'Reset enquiry' }))
    expect(screen.getByLabelText('Enquiry message')).toHaveValue('An unsupported message')
  })

  it('preserves input after extraction failure and allows retry', async () => {
    vi.spyOn(extraction, 'extractSample').mockRejectedValueOnce(new Error('Temporary extraction failure. Please retry.'))
    render(<App />)
    fireEvent.change(screen.getByLabelText('Fictional example'), { target: { value: 'fourways' } })
    const input = screen.getByLabelText('Enquiry message')
    const text = (input as HTMLTextAreaElement).value
    fireEvent.click(screen.getByRole('button', { name: 'Extract sample enquiry' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Temporary extraction failure')
    expect(input).toHaveValue(text)
    expect(screen.queryByLabelText('Guest count')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Extract sample enquiry' }))
    expect(await screen.findByLabelText('Guest count')).toHaveValue('')
  })

  it('keeps all 20 items, preserves edits across pages and opens an off-page warning', async () => {
    const sample = makeManyItemsSample()
    vi.spyOn(extraction, 'extractSample').mockResolvedValue(sample.draft)
    render(<App />)
    fireEvent.change(screen.getByLabelText('Enquiry message'), { target: { value: sample.message } })
    fireEvent.click(screen.getByRole('button', { name: 'Extract sample enquiry' }))
    expect(await screen.findByText('Equipment · 20 requested items')).toBeInTheDocument()
    expect(screen.getAllByTestId('equipment-item')).toHaveLength(5)
    fireEvent.click(screen.getByRole('button', { name: 'Edit item 1' }))
    fireEvent.change(screen.getByLabelText('Quantity — item 1'), { target: { value: '101' } })
    fireEvent.click(screen.getByRole('checkbox', { name: /I have reviewed all 20/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Next equipment page' }))
    expect(screen.getByRole('checkbox')).toBeChecked()
    expect(screen.queryByLabelText('Quantity — item 1')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Next equipment page' }))
    fireEvent.click(screen.getByRole('button', { name: 'Edit item 11' }))
    fireEvent.change(screen.getByLabelText('Quantity — item 11'), { target: { value: '111' } })
    expect(screen.getByRole('checkbox')).not.toBeChecked()
    fireEvent.click(screen.getByText('1 detail needs clarification'))
    fireEvent.click(screen.getByRole('button', { name: /Sample equipment 18: required quantity/ }))
    expect(await screen.findByLabelText('Quantity — item 18')).toHaveValue('')
    expect(screen.getAllByRole('button', { name: /Close item/ })).toHaveLength(1)
    for (let index = 0; index < 3; index++) fireEvent.click(screen.getByRole('button', { name: 'Previous equipment page' }))
    fireEvent.click(screen.getByRole('button', { name: 'Edit item 1' }))
    expect(screen.getByLabelText('Quantity — item 1')).toHaveValue('101')
  })
})
