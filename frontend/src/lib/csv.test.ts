// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { samples } from '../data/sampleEnquiries'
import { createCsv, csvCell } from './csv'
import { makeManyItemsSample } from '../test/manyItems'

// A small independent CSV reader verifies quoting and embedded line breaks.
function readCsv(csv: string) {
  const rows: string[][] = []
  let row: string[] = [], cell = '', quoted = false
  const text = csv.replace(/^\uFEFF/, '')
  for (let index = 0; index < text.length; index++) {
    const char = text[index]
    if (char === '"') {
      if (quoted && text[index + 1] === '"') { cell += '"'; index++ }
      else quoted = !quoted
    } else if (char === ',' && !quoted) { row.push(cell); cell = '' }
    else if (char === '\r' && text[index + 1] === '\n' && !quoted) {
      row.push(cell); rows.push(row); row = []; cell = ''; index++
    } else cell += char
  }
  return rows
}

describe('reviewed safe CSV', () => {
  it('exports all 20 items, including off-page corrections and unresolved values', () => {
    const draft = makeManyItemsSample().draft
    draft.items[10].quantity = '111'
    const rows = readCsv(createCsv(draft, true))
    expect(rows).toHaveLength(21)
    const quantity = rows[0].indexOf('quantity')
    expect(rows[11][quantity]).toBe('111')
    expect(rows[18][quantity]).toBe('')
    expect(rows[20]).toContain('Sample equipment 20')
  })
  it('requires review and valid values', () => {
    const draft = structuredClone(samples[0].draft)
    expect(() => createCsv(draft, false)).toThrow(/review/i)
    draft.items[0].quantity = '-1'
    expect(() => createCsv(draft, true)).toThrow(/valid/i)
  })
  it('round trips corrected quantities, punctuation and newlines while retaining unresolved blanks', () => {
    const draft = structuredClone(samples[0].draft)
    draft.items[0].quantity = '45'
    draft.items[0].notes = 'Customer said "gold", please confirm\nSecond line'
    const rows = readCsv(createCsv(draft, true))
    const headers = rows[0]
    const value = (row: number, key: string) => rows[row][headers.indexOf(key)]
    expect(rows).toHaveLength(4)
    expect(value(1, 'quantity')).toBe('45')
    expect(value(1, 'raw_item_text')).toBe('50 Tiffany chairs')
    expect(value(1, 'item_description')).toBe('Tiffany chairs')
    expect(value(1, 'notes')).toBe(draft.items[0].notes)
    expect(value(1, 'event_date')).toBe('')
    expect(value(1, 'event_date_confirmed')).toBe('false')
    expect(value(3, 'quantity')).toBe('')
    expect(value(3, 'unresolved_fields')).toContain('quantity-3')
    expect(value(1, 'reviewed')).toBe('true')
    expect(value(1, 'event_date_raw')).toBe('28 November')
  })
  it.each(['=SUM(1,1)', '+cmd', '-2+3', '@SUM(1)', ' \t=1', '\n+1'])(
    'neutralises formula-leading text %j', value => {
      const rows = readCsv(`${csvCell(value)}\r\n`)
      expect(rows[0][0]).toBe(`'${value}`)
    },
  )
})
