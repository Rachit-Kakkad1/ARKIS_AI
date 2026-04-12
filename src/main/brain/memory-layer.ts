import { ProcessingResult } from './types'

interface MemoryEntry {
  result: ProcessingResult
  timestamp: number
}

const memoryCache = new Map<string, MemoryEntry>()
let maxMemorySize = 1000

export function setMaxMemorySize(size: number): void {
  maxMemorySize = size
}

export function getMaxMemorySize(): number {
  return maxMemorySize
}

export function cacheResult(input: string, result: ProcessingResult): void {
  const normalizedInput = normalizeForCache(input)

  if (memoryCache.size >= maxMemorySize) {
    const oldestKey = findOldestEntry()
    if (oldestKey) {
      memoryCache.delete(oldestKey)
    }
  }

  memoryCache.set(normalizedInput, {
    result,
    timestamp: Date.now()
  })
}

export function getCachedResult(input: string): ProcessingResult | null {
  const normalizedInput = normalizeForCache(input)
  const entry = memoryCache.get(normalizedInput)

  if (entry) {
    entry.timestamp = Date.now()
    return entry.result
  }

  return null
}

export function hasCachedResult(input: string): boolean {
  const normalizedInput = normalizeForCache(input)
  return memoryCache.has(normalizedInput)
}

export function clearMemory(): void {
  memoryCache.clear()
}

export function getMemorySize(): number {
  return memoryCache.size
}

export function getMemoryKeys(): string[] {
  return Array.from(memoryCache.keys())
}

function normalizeForCache(input: string): string {
  return input.toLowerCase().trim().replace(/\s+/g, ' ')
}

function findOldestEntry(): string | null {
  let oldestKey: string | null = null
  let oldestTime = Infinity

  for (const [key, entry] of memoryCache) {
    if (entry.timestamp < oldestTime) {
      oldestTime = entry.timestamp
      oldestKey = key
    }
  }

  return oldestKey
}

export function getMemoryStats(): {
  size: number
  maxSize: number
  oldestEntry: number | null
  newestEntry: number | null
} {
  let oldestEntry: number | null = null
  let newestEntry: number | null = null

  for (const entry of memoryCache.values()) {
    if (oldestEntry === null || entry.timestamp < oldestEntry) {
      oldestEntry = entry.timestamp
    }
    if (newestEntry === null || entry.timestamp > newestEntry) {
      newestEntry = entry.timestamp
    }
  }

  return {
    size: memoryCache.size,
    maxSize: maxMemorySize,
    oldestEntry,
    newestEntry
  }
}
