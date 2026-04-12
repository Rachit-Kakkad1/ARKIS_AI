import { SemanticMemoryEntry, ProcessingResult, BrainConfig } from './types'
import { generateEmbedding } from './nlp-engine'

const DEFAULT_CONFIG: BrainConfig = {
  highConfidenceThreshold: 0.8,
  mediumConfidenceThreshold: 0.5,
  lowConfidenceThreshold: 0.3,
  maxMemorySize: 1000,
  modelName: 'Xenova/all-MiniLM-L6-v2',
  semanticMemoryThreshold: 0.9
}

let config = { ...DEFAULT_CONFIG }

let memoryEntries: SemanticMemoryEntry[] = []
let maxSize = 1000

export function configureSemanticMemory(newConfig: Partial<BrainConfig>): void {
  config = { ...config, ...newConfig }
  maxSize = config.maxMemorySize
}

export function getConfig(): BrainConfig {
  return { ...config }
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

export async function storeInMemory(input: string, result: ProcessingResult): Promise<void> {
  try {
    const embedding = await generateEmbedding(input)

    const entry: SemanticMemoryEntry = {
      input,
      embedding,
      result,
      timestamp: Date.now(),
      action:
        result.status === 'executed' || result.status === 'confirmation_required'
          ? result.action
          : 'fallback'
    }

    if (memoryEntries.length >= maxSize) {
      evictLRU()
    }

    memoryEntries.push(entry)
  } catch (e) {
    console.warn('[SemanticMemory] Failed to store:', e)
  }
}

export async function findSimilar(input: string): Promise<ProcessingResult | null> {
  if (memoryEntries.length === 0) return null

  try {
    const inputEmbedding = await generateEmbedding(input)

    let bestMatch: SemanticMemoryEntry | null = null
    let bestScore = 0

    for (const entry of memoryEntries) {
      const score = cosineSimilarity(inputEmbedding, entry.embedding)

      if (score > bestScore) {
        bestScore = score
        bestMatch = entry
      }
    }

    if (bestMatch && bestScore >= config.semanticMemoryThreshold) {
      bestMatch.timestamp = Date.now()
      return bestMatch.result
    }

    return null
  } catch (e) {
    console.warn('[SemanticMemory] Failed to find similar:', e)
    return null
  }
}

export function hasSimilarInMemory(input: string): boolean {
  return false
}

function evictLRU(): void {
  if (memoryEntries.length === 0) return

  let oldestIndex = 0
  let oldestTime = Infinity

  for (let i = 0; i < memoryEntries.length; i++) {
    if (memoryEntries[i].timestamp < oldestTime) {
      oldestTime = memoryEntries[i].timestamp
      oldestIndex = i
    }
  }

  memoryEntries.splice(oldestIndex, 1)
}

export function clearSemanticMemory(): void {
  memoryEntries = []
}

export function getMemoryStats(): {
  size: number
  maxSize: number
  threshold: number
  actions: Record<string, number>
} {
  const actions: Record<string, number> = {}

  for (const entry of memoryEntries) {
    actions[entry.action] = (actions[entry.action] || 0) + 1
  }

  return {
    size: memoryEntries.length,
    maxSize: maxSize,
    threshold: config.semanticMemoryThreshold,
    actions
  }
}

export function resetConfig(): void {
  config = { ...DEFAULT_CONFIG }
}
