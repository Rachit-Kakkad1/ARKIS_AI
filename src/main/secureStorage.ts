/**
 * ARKIS AI — Secure Key Storage Module
 * =====================================
 * Uses Electron's safeStorage (OS-level keychain/Credential Manager)
 * to encrypt API keys before persisting them via electron-store.
 *
 * SECURITY NOTES:
 * - Keys are encrypted at rest using the OS credential manager
 * - Key names are stored as SHA-256 hashes to prevent metadata leakage
 * - Only the Electron main process has access to this module
 * - The renderer NEVER receives raw key values
 */

import { safeStorage } from 'electron'
import Store from 'electron-store'
import { createHash } from 'crypto'

const store = new Store()

/** Allowed key identifiers that the renderer is permitted to store/query */
export const ALLOWED_KEY_NAMES = [
  'gemini',
  'groq',
  'huggingface',
  'notion',
  'notion_db_id',
  'tavily'
] as const

export type AllowedKeyName = (typeof ALLOWED_KEY_NAMES)[number]

/** Hash key names so raw identifiers aren't visible in the JSON store file */
function hashKeyName(keyName: string): string {
  return 'sk_' + createHash('sha256').update(`arkis_${keyName}`).digest('hex').slice(0, 16)
}

export const SecureStorage = {
  /**
   * Encrypt and persist an API key.
   * @param keyName - One of the ALLOWED_KEY_NAMES
   * @param value   - The raw API key string
   */
  setKey(keyName: AllowedKeyName, value: string): void {
    const storeKey = hashKeyName(keyName)

    if (safeStorage.isEncryptionAvailable()) {
      const encrypted = safeStorage.encryptString(value)
      store.set(storeKey, encrypted.toString('base64'))
    } else {
      // Fallback: base64 encoding (NOT secure — but better than plaintext)
      store.set(storeKey, Buffer.from(value).toString('base64'))
    }
  },

  /**
   * Retrieve and decrypt an API key.
   * @returns The decrypted key string, or null if not found
   */
  getKey(keyName: AllowedKeyName): string | null {
    const storeKey = hashKeyName(keyName)
    const data = store.get(storeKey) as string | undefined

    if (!data) return null

    try {
      if (safeStorage.isEncryptionAvailable()) {
        return safeStorage.decryptString(Buffer.from(data, 'base64'))
      }
      return Buffer.from(data, 'base64').toString('utf8')
    } catch (e) {
      console.error(`[SecureStorage] Failed to decrypt key "${keyName}":`, e)
      return null
    }
  },

  /**
   * Delete a stored key.
   */
  deleteKey(keyName: AllowedKeyName): void {
    const storeKey = hashKeyName(keyName)
    store.delete(storeKey)
  },

  /**
   * Returns a map of { keyName: boolean } indicating which keys exist.
   * Used by the renderer to show status indicators without exposing values.
   */
  getProviderStatus(): Record<AllowedKeyName, boolean> {
    const status = {} as Record<AllowedKeyName, boolean>
    for (const name of ALLOWED_KEY_NAMES) {
      status[name] = !!this.getKey(name)
    }
    return status
  }
}
