import { IntentMatch } from './types'
import { INTENT_REGISTRY } from './intents/system-intents'
import { generateEmbedding, initializeNLPEngine, isNLPReady } from './nlp-engine'
import { logDecision } from './observability'

interface IntentExample {
  example: string
  embedding: number[]
}

interface IntentData {
  action: string
  examples: IntentExample[]
  requiresConfirmation: boolean
  riskLevel: 'low' | 'medium' | 'high'
}

let intentData: IntentData[] = []
let isIntentIndexBuilt = false

const MIN_SIMILARITY_THRESHOLD = 0.3

export async function buildIntentIndex(): Promise<void> {
  if (isIntentIndexBuilt) return

  intentData = []

  for (const intent of INTENT_REGISTRY) {
    const examples: IntentExample[] = []

    for (const exampleText of intent.examples) {
      try {
        const embedding = await generateEmbedding(exampleText)
        examples.push({
          example: exampleText,
          embedding
        })
      } catch (e) {
        console.warn(`[IntentMatcher] Failed to embed: ${exampleText}`)
      }
    }

    if (examples.length > 0) {
      intentData.push({
        action: intent.action,
        examples,
        requiresConfirmation: intent.requiresConfirmation,
        riskLevel: intent.riskLevel
      })
    }
  }

  isIntentIndexBuilt = true
}

export function isReady(): boolean {
  return isNLPReady() && isIntentIndexBuilt
}

export async function matchIntent(input: string): Promise<IntentMatch> {
  if (!isReady()) {
    await initializeNLPEngine()
    await buildIntentIndex()
  }

  const inputEmbedding = await generateEmbedding(input)

  let bestMatch: IntentMatch = {
    action: null,
    score: 0,
    requiresConfirmation: false,
    riskLevel: 'low'
  }

  for (const intent of intentData) {
    let maxScore = 0
    let matchedExample = ''

    for (const ex of intent.examples) {
      const score = cosineSimilarity(inputEmbedding, ex.embedding)

      if (score > maxScore) {
        maxScore = score
        matchedExample = ex.example
      }
    }

    if (maxScore > bestMatch.score && maxScore >= MIN_SIMILARITY_THRESHOLD) {
      bestMatch = {
        action: intent.action,
        score: maxScore,
        requiresConfirmation: intent.requiresConfirmation,
        riskLevel: intent.riskLevel,
        matchedExample
      }
    }
  }

  logDecision({
    input,
    detectedIntent: bestMatch.action,
    score: bestMatch.score,
    riskLevel: bestMatch.riskLevel
  })

  return bestMatch
}

function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length || a.length === 0) return 0

  let dotProduct = 0
  let normA = 0
  let normB = 0

  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i]
    normA += a[i] * a[i]
    normB += b[i] * b[i]
  }

  if (normA === 0 || normB === 0) return 0

  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB))
}

export function resetIntentIndex(): void {
  intentData = []
  isIntentIndexBuilt = false
}

export function getIntentCount(): number {
  let count = 0
  for (const intent of intentData) {
    count += intent.examples.length
  }
  return count
}
