export type RiskLevel = 'low' | 'medium' | 'high'

export interface Intent {
  action: string
  category: string
  subcategory?: string
  examples: string[]
  riskLevel: RiskLevel
  requiresConfirmation: boolean
}

export interface IntentMatch {
  action: string | null
  score: number
  requiresConfirmation: boolean
  riskLevel: RiskLevel
  matchedExample?: string
}

export interface ProcessedInput {
  original: string
  normalized: string
  tokens: string[]
}

export interface BrainConfig {
  highConfidenceThreshold: number
  mediumConfidenceThreshold: number
  lowConfidenceThreshold: number
  maxMemorySize: number
  modelName: string
  semanticMemoryThreshold: number
}

export type ExecutionResult = { success: true; result: string } | { success: false; error: string }

export type ProcessingResult =
  | { status: 'executed'; action: string; result: string }
  | { status: 'confirmation_required'; action: string; question: string; riskLevel: RiskLevel }
  | { status: 'fallback'; reason: string; originalInput: string }

export interface EmbeddingCache {
  [key: string]: number[]
}

export type CommandMapper = () => string | string[]

export interface SemanticMemoryEntry {
  input: string
  embedding: number[]
  result: ProcessingResult
  timestamp: number
  action: string
}

export interface DecisionLog {
  timestamp: number
  input: string
  detectedIntent: string | null
  score: number
  riskLevel: RiskLevel
  executionPath: 'semantic_memory' | 'local_execute' | 'confirmation' | 'fallback'
  executionTimeMs: number
}
