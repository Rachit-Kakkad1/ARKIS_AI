import { DecisionLog, RiskLevel } from './types'

const MAX_LOG_ENTRIES = 1000
let decisionLogs: DecisionLog[] = []

interface LogEntry {
  timestamp: number
  level: 'debug' | 'info' | 'warn' | 'error'
  message: string
  data?: Record<string, unknown>
}

let systemLogs: LogEntry[] = []

export function logDecision(
  decision: Omit<DecisionLog, 'timestamp' | 'executionPath' | 'executionTimeMs'>
): void {
  const entry: DecisionLog = {
    ...decision,
    timestamp: Date.now(),
    executionPath: 'fallback',
    executionTimeMs: 0
  }

  decisionLogs.push(entry)

  if (decisionLogs.length > MAX_LOG_ENTRIES) {
    decisionLogs.shift()
  }
}

export function updateExecutionPath(path: DecisionLog['executionPath'], timeMs: number): void {
  if (decisionLogs.length > 0) {
    decisionLogs[decisionLogs.length - 1].executionPath = path
    decisionLogs[decisionLogs.length - 1].executionTimeMs = timeMs
  }
}

export function getLatestDecision(): DecisionLog | null {
  return decisionLogs.length > 0 ? decisionLogs[decisionLogs.length - 1] : null
}

export function getDecisionHistory(limit = 100): DecisionLog[] {
  return decisionLogs.slice(-limit)
}

export function clearDecisionHistory(): void {
  decisionLogs = []
}

export function log(
  level: LogEntry['level'],
  message: string,
  data?: Record<string, unknown>
): void {
  const entry: LogEntry = {
    timestamp: Date.now(),
    level,
    message,
    data
  }

  systemLogs.push(entry)

  if (systemLogs.length > MAX_LOG_ENTRIES) {
    systemLogs.shift()
  }

  const prefix = `[${level.toUpperCase()}]`
  switch (level) {
    case 'error':
      console.error(prefix, message, data || '')
      break
    case 'warn':
      console.warn(prefix, message, data || '')
      break
    case 'debug':
      console.debug(prefix, message, data || '')
      break
    default:
      console.log(prefix, message, data || '')
  }
}

export function getSystemLogs(limit = 100): LogEntry[] {
  return systemLogs.slice(-limit)
}

export function clearSystemLogs(): void {
  systemLogs = []
}

export interface BrainMetrics {
  totalDecisions: number
  executedCount: number
  confirmationCount: number
  fallbackCount: number
  averageScore: number
  highRiskCount: number
  topActions: Record<string, number>
}

export function getMetrics(): BrainMetrics {
  const executedCount = decisionLogs.filter((d) => d.executionPath === 'local_execute').length
  const confirmationCount = decisionLogs.filter((d) => d.executionPath === 'confirmation').length
  const fallbackCount = decisionLogs.filter((d) => d.executionPath === 'fallback').length

  const scores = decisionLogs.filter((d) => d.score > 0).map((d) => d.score)
  const averageScore = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0

  const highRiskCount = decisionLogs.filter((d) => d.riskLevel === 'high').length

  const actionCounts: Record<string, number> = {}
  for (const log of decisionLogs) {
    if (log.detectedIntent) {
      actionCounts[log.detectedIntent] = (actionCounts[log.detectedIntent] || 0) + 1
    }
  }

  return {
    totalDecisions: decisionLogs.length,
    executedCount,
    confirmationCount,
    fallbackCount,
    averageScore: Math.round(averageScore * 1000) / 1000,
    highRiskCount,
    topActions: actionCounts
  }
}

export function formatDecisionLog(log: DecisionLog): string {
  const riskEmoji = log.riskLevel === 'high' ? '🔴' : log.riskLevel === 'medium' ? '🟡' : '🟢'
  const pathEmoji =
    log.executionPath === 'local_execute'
      ? '⚡'
      : log.executionPath === 'confirmation'
        ? '❓'
        : log.executionPath === 'semantic_memory'
          ? '💾'
          : '🔄'

  return `${riskEmoji} ${pathEmoji} [${log.score.toFixed(2)}] ${log.detectedIntent || 'none'} | ${log.executionPath} (${log.executionTimeMs}ms)`
}
