import { ProcessedInput } from './types'

const SPEECH_ARTIFACTS = [
  'uh',
  'um',
  'er',
  'ah',
  'like',
  'you know',
  'basically',
  'actually',
  'so',
  'well',
  'yeah',
  'okay',
  'right',
  'hey',
  'please',
  'thanks',
  'thank you'
]

const NOISE_PATTERN = /[^\w\s]/g
const MULTI_SPACE_PATTERN = /\s+/g

export function preprocessInput(input: string): ProcessedInput {
  if (!input || typeof input !== 'string') {
    return { original: '', normalized: '', tokens: [] }
  }

  let normalized = input.toLowerCase().trim()

  for (const artifact of SPEECH_ARTIFACTS) {
    const pattern = new RegExp(`\\b${escapeRegex(artifact)}\\b`, 'gi')
    normalized = normalized.replace(pattern, '')
  }

  normalized = normalized.replace(NOISE_PATTERN, ' ')
  normalized = normalized.replace(MULTI_SPACE_PATTERN, ' ')
  normalized = normalized.trim()

  const tokens = normalized.split(/\s+/).filter((t) => t.length > 0)

  return {
    original: input,
    normalized,
    tokens
  }
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function isEmptyInput(processed: ProcessedInput): boolean {
  return processed.normalized.length === 0 || processed.tokens.length === 0
}
