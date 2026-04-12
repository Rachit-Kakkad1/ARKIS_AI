import { ProcessingResult } from './types'
import { preprocessInput, isEmptyInput } from './preprocessor'
import { initializeNLPEngine, isNLPReady } from './nlp-engine'
import { buildIntentIndex, matchIntent, isReady as isMatcherReady } from './intent-matcher'
import {
  evaluateConfidence,
  shouldExecute,
  shouldFallback,
  requiresConfirmation,
  getConfidenceScore
} from './confidence-gate'
import { executeAction } from './safe-executor'
import { cacheResult, getCachedResult, hasCachedResult } from './memory-layer'
import { app, ipcMain } from 'electron'
import { is } from '@electron-toolkit/utils'

let isInitialized = false

export async function initializeBrain(): Promise<boolean> {
  if (isInitialized) return true

  try {
    await initializeNLPEngine()
    await buildIntentIndex()
    isInitialized = true
    return true
  } catch (error) {
    console.error('[Brain] Initialization failed:', error)
    return false
  }
}

export async function processInput(userInput: string): Promise<ProcessingResult> {
  if (!isInitialized) {
    const initResult = await initializeBrain()
    if (!initResult) {
      return {
        status: 'fallback',
        reason: 'Brain initialization failed',
        originalInput: userInput
      }
    }
  }

  if (hasCachedResult(userInput)) {
    const cached = getCachedResult(userInput)
    if (cached) {
      return cached
    }
  }

  const processed = preprocessInput(userInput)

  if (isEmptyInput(processed)) {
    return {
      status: 'fallback',
      reason: 'Empty or invalid input',
      originalInput: userInput
    }
  }

  const match = await matchIntent(processed.normalized)

  if (!match.action) {
    const result = {
      status: 'fallback' as const,
      reason: 'No matching intent found',
      originalInput: userInput
    }
    cacheResult(userInput, result)
    return result
  }

  const confidence = evaluateConfidence(match)

  if (confidence === 'high' && !match.requiresConfirmation) {
    const execResult = await executeAction(match.action)
    if (execResult.success) {
      const result = {
        status: 'executed' as const,
        action: match.action,
        result: execResult.result
      }
      cacheResult(userInput, result)
      return result
    }
  }

  if (confidence === 'medium' || match.requiresConfirmation) {
    const confirmMessages: Record<string, string> = {
      shutdown: 'Did you mean shutdown?',
      restart: 'Did you mean restart?',
      lock: 'Did you mean lock screen?',
      sleep: 'Did you mean sleep?',
      hibernate: 'Did you mean hibernate?'
    }

    const question =
      confirmMessages[match.action] ||
      `Did you mean ${match.action}? (Confidence: ${getConfidenceScore(match) * 100}%)`

    const result = {
      status: 'confirmation_required' as const,
      action: match.action,
      question
    }
    cacheResult(userInput, result)
    return result
  }

  const result = {
    status: 'fallback' as const,
    reason: `Low confidence (${getConfidenceScore(match) * 100}%)`,
    originalInput: userInput
  }
  cacheResult(userInput, result)
  return result
}

export async function confirmAction(userInput: string): Promise<ProcessingResult> {
  if (hasCachedResult(userInput)) {
    const cached = getCachedResult(userInput)
    if (cached && (cached as any).action) {
      const action = (cached as any).action
      const execResult = await executeAction(action)

      if (execResult.success) {
        return {
          status: 'executed',
          action,
          result: execResult.result
        }
      }
    }
  }

  return {
    status: 'fallback',
    reason: 'No pending confirmation',
    originalInput: userInput
  }
}

export function isBrainReady(): boolean {
  return isInitialized && isNLPReady() && isMatcherReady()
}

export function getBrainStatus(): {
  initialized: boolean
  nlpReady: boolean
  matcherReady: boolean
} {
  return {
    initialized: isInitialized,
    nlpReady: isNLPReady(),
    matcherReady: isMatcherReady()
  }
}

export function registerBrainHandlers(): void {
  ipcMain.handle('brain-process', async (_, input: string) => {
    return await processInput(input)
  })

  ipcMain.handle('brain-confirm', async (_, input: string) => {
    return await confirmAction(input)
  })

  ipcMain.handle('brain-status', () => {
    return getBrainStatus()
  })

  console.log('[Brain] IPC handlers registered')
}

export async function handleSystemQuery(action: string): Promise<string> {
  switch (action) {
    case 'get_time':
      const now = new Date()
      return now.toLocaleTimeString()

    case 'get_date':
      const today = new Date()
      return today.toLocaleDateString()

    case 'get_battery':
      try {
        if (is.dev) {
          return 'Battery info not available in dev mode'
        }
        return 'Battery query handled by system handlers'
      } catch {
        return 'Battery info not available'
      }

    default:
      return ''
  }
}
