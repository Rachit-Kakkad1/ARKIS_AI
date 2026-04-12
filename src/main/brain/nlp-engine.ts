import { pipeline } from '@xenova/transformers'
import { EmbeddingCache } from './types'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let embeddingPipeline: any = null
let isInitialized = false
let embeddingCache: EmbeddingCache = {}

const MODEL_NAME = 'Xenova/all-MiniLM-L6-v2'

export async function initializeNLPEngine(): Promise<void> {
  if (isInitialized) return

  try {
    embeddingPipeline = await pipeline('feature-extraction', MODEL_NAME, {
      quantized: true
    })
    isInitialized = true
  } catch (error) {
    throw new Error(`Failed to initialize NLP engine: ${error}`)
  }
}

export function isNLPReady(): boolean {
  return isInitialized && embeddingPipeline !== null
}

export async function generateEmbedding(text: string): Promise<number[]> {
  if (!embeddingPipeline) {
    throw new Error('NLP engine not initialized')
  }

  const cacheKey = text.toLowerCase().trim()
  if (embeddingCache[cacheKey]) {
    return embeddingCache[cacheKey]
  }

  const output = embeddingPipeline(text, {
    pooling: 'mean',
    normalize: true
  })

  const embedding = Array.isArray(output) ? Array.from(output) : Array.from(output.data)

  embeddingCache[cacheKey] = embedding
  return embedding
}

export async function generateEmbeddings(texts: string[]): Promise<Map<string, number[]>> {
  const results = new Map<string, number[]>()

  for (const text of texts) {
    const embedding = await generateEmbedding(text)
    results.set(text, embedding)
  }

  return results
}

export function clearCache(): void {
  embeddingCache = {}
}

export function getCacheSize(): number {
  return Object.keys(embeddingCache).length
}
