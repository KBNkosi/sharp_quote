import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the product header and the introduction as the main heading', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'From enquiry to quote-ready order',
      }),
    ).toBeInTheDocument()

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    const header = screen.getByRole('banner')
    expect(header).toHaveTextContent('SharpQuote')
    expect(header).toHaveTextContent('Event Equipment Hire Enquiry Assistant')
    expect(screen.getByText(/into structured orders, highlight missing details and prepare a reply/)).toBeInTheDocument()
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
})
