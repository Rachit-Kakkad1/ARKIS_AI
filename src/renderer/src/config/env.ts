/**
 * ARKIS AI — Frontend Environment Validation
 * =============================================
 * Validates that all required VITE_ env variables are present at startup.
 * If any are missing, throws a descriptive error caught by SystemErrorBoundary.
 *
 * SECURITY: Only non-sensitive URL config variables should exist here.
 * All API keys are managed via Electron safeStorage (BYOK model).
 */

const REQUIRED_VARS = ['VITE_BACKEND_KEY'] as const

for (const varName of REQUIRED_VARS) {
  if (!import.meta.env[varName]) {
    throw new Error(
      `[ARKIS] Missing required environment variable: ${varName}. ` +
        `Check your .env file and ensure it is configured correctly.`
    )
  }
}

export const env = {
  BACKEND_URL: import.meta.env.VITE_BACKEND_KEY as string,
  FRONTEND_URL: import.meta.env.VITE_FRONTEND_KEY as string || 'http://localhost:3000',
  IS_DEV: import.meta.env.DEV,
  IS_PROD: import.meta.env.PROD
} as const
