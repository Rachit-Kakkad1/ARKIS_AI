import { ElectronAPI } from '@electron-toolkit/preload'

declare global {
  interface Window {
    electron: ElectronAPI & {
      ipcRenderer: {
        invoke(channel: string, ...args: any[]): Promise<any>
        send(channel: string, ...args: any[]): void
        on(channel: string, func: (...args: any[]) => void): () => void
      }
    }
    api: {
      storeApiKey: (
        keyName: string,
        value: string
      ) => Promise<{ success: boolean; error?: string }>
      deleteApiKey: (keyName: string) => Promise<{ success: boolean }>
      getProviderStatus: () => Promise<Record<string, boolean>>
      invokeAI: (
        provider: string,
        payload: Record<string, unknown>
      ) => Promise<{ success: boolean; data?: any; error?: string }>
    }
  }
}
