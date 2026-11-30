import { samples } from '../data/sampleEnquiries'
import type { Draft } from '../types/workflow'
import { validateEnquiry } from './workflow'

const normalise = (value: string) => value.replace(/\r\n?/g, '\n').trim()

export async function extractSample(rawMessage: string): Promise<Draft> {
  const validation = validateEnquiry(rawMessage)
  if (validation) throw new Error(validation)
  // An explicit local simulation, not a network request or AI response.
  await new Promise(resolve => setTimeout(resolve, 200))
  const sample = samples.find(example => normalise(example.message) === normalise(rawMessage))
  if (!sample) throw new Error('Sample mode only recognises the supported fictional examples. Load an example and try again. Arbitrary enquiry extraction requires the later AI integration.')
  return { ...structuredClone(sample.draft), originalMessage: rawMessage }
}
