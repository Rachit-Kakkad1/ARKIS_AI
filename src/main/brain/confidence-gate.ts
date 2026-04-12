import { IntentMatch, BrainConfig, RiskLevel } from './types'

const DEFAULT_CONFIG: BrainConfig = {
  highConfidenceThreshold: 0.8,
  mediumConfidenceThreshold: 0.5,
  lowConfidenceThreshold: 0.3,
  maxMemorySize: 1000,
  modelName: 'Xenova/all-MiniLM-L6-v2',
  semanticMemoryThreshold: 0.9
}

let config = { ...DEFAULT_CONFIG }

export function configure(newConfig: Partial<BrainConfig>): void {
  config = { ...config, ...newConfig }
}

export function getConfig(): BrainConfig {
  return { ...config }
}

export type ConfidenceLevel = 'high' | 'medium' | 'low'

export function evaluateConfidence(match: IntentMatch): ConfidenceLevel {
  if (match.score >= config.highConfidenceThreshold) {
    return 'high'
  }
  if (match.score >= config.mediumConfidenceThreshold) {
    return 'medium'
  }
  return 'low'
}

export function shouldAutoExecute(match: IntentMatch): boolean {
  const confidence = evaluateConfidence(match)

  if (match.riskLevel === 'high') {
    return false
  }

  if (match.riskLevel === 'medium' && confidence !== 'high') {
    return false
  }

  if (match.riskLevel === 'low' && confidence === 'high') {
    return true
  }

  if (match.riskLevel === 'low' && confidence === 'medium' && !match.requiresConfirmation) {
    return true
  }

  return false
}

export function requiresConfirmation(match: IntentMatch): boolean {
  if (match.riskLevel === 'high') {
    return true
  }

  const confidence = evaluateConfidence(match)

  if (match.riskLevel === 'medium' && confidence !== 'high') {
    return true
  }

  if (confidence === 'medium' && match.requiresConfirmation) {
    return true
  }

  return false
}

export function shouldFallback(match: IntentMatch): boolean {
  return evaluateConfidence(match) === 'low' || match.score < config.lowConfidenceThreshold
}

export function getConfidenceScore(match: IntentMatch): number {
  return Math.round(match.score * 1000) / 1000
}

export function getThresholdBreakdown(match: IntentMatch): {
  level: ConfidenceLevel
  score: number
  riskLevel: RiskLevel
  threshold: string
  shouldExecute: boolean
  shouldConfirm: boolean
} {
  const level = evaluateConfidence(match)
  const execute = shouldAutoExecute(match)
  const confirm = requiresConfirmation(match)

  let threshold: string
  switch (level) {
    case 'high':
      threshold = `>= ${config.highConfidenceThreshold}`
      break
    case 'medium':
      threshold = `${config.mediumConfidenceThreshold} - ${config.highConfidenceThreshold}`
      break
    case 'low':
      threshold = `< ${config.mediumConfidenceThreshold}`
      break
  }

  return {
    level,
    score: getConfidenceScore(match),
    riskLevel: match.riskLevel,
    threshold,
    shouldExecute: execute,
    shouldConfirm: confirm
  }
}

export function resetConfig(): void {
  config = { ...DEFAULT_CONFIG }
}
