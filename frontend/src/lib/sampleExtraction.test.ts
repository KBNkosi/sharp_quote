// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { samples } from '../data/sampleEnquiries'
import { extractSample } from './sampleExtraction'

describe('explicit sample extraction', () => {
  it('recognises supported examples and keeps the original input separate', async () => {
    const input = `  ${samples[0].message}\r\n`
    const result = await extractSample(input)
    expect(result.originalMessage).toBe(input)
    expect(result.items[0].quantity).toBe('50')
    result.items[0].quantity = '45'
    expect(samples[0].draft.items[0].quantity).toBe('50')
  })
  it('rejects unrelated enquiries rather than returning a canned result', async () => {
    await expect(extractSample('I need 200 blue chairs tomorrow')).rejects.toThrow(/supported fictional/i)
  })
})
