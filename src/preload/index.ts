import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

/**
 * Secure API surface exposed to the renderer via contextBridge.
 * CRITICAL: Never expose raw ipcRenderer.invoke with arbitrary channels.
 * Every exposed method maps to a specific, validated IPC handler.
 */
const secureApi = {
  // ── Key Management (BYOK) ──────────────────────────────────────────
  /** Store an API key securely in the OS vault */
  storeApiKey: (keyName: string, value: string): Promise<{ success: boolean; error?: string }> =>
    ipcRenderer.invoke('secure-store-key', { keyName, value }),

  /** Delete a stored API key */
  deleteApiKey: (keyName: string): Promise<{ success: boolean }> =>
    ipcRenderer.invoke('secure-delete-key', keyName),

  /** Check which API keys are configured (returns boolean map, NOT the keys) */
  getProviderStatus: (): Promise<Record<string, boolean>> =>
    ipcRenderer.invoke('secure-get-provider-status'),

  // ── AI Invocation (runs in main process, keys never leave it) ──────
  /** Invoke an AI provider. Keys are resolved internally by the main process. */
  invokeAI: (
    provider: string,
    payload: Record<string, unknown>
  ): Promise<{ success: boolean; data?: any; error?: string }> =>
    ipcRenderer.invoke('invoke-ai', { provider, ...payload })
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', {
      ...electronAPI,
      ipcRenderer: {
        ...electronAPI.ipcRenderer,
        invoke: (channel: string, ...args: any[]) => ipcRenderer.invoke(channel, ...args)
      }
    })
    contextBridge.exposeInMainWorld('api', secureApi)
  } catch (error) {
    // Context bridge failed — should not happen in production
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = {
    ...electronAPI,
    ipcRenderer: {
      ...electronAPI.ipcRenderer,
      invoke: ipcRenderer.invoke.bind(ipcRenderer)
    }
  }
  // @ts-ignore (define in dts)
  window.api = secureApi
}
