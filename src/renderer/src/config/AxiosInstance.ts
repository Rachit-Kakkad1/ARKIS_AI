import { useAuthStore } from '@renderer/store/auth-store'
import axios, { AxiosError, AxiosRequestConfig } from 'axios'

/**
 * Runtime environment validation
 */
const BACKEND_URL = import.meta.env.VITE_BACKEND_KEY
if (!BACKEND_URL) {
  throw new Error('[ARKIS] Missing required env var: VITE_BACKEND_KEY')
}

interface CustomAxiosRequestConfig extends AxiosRequestConfig {
  _retry?: boolean
}
type QueueItem = {
  resolve: (token: string) => void
  reject: (err: any) => void
}

const AxiosInstance = axios.create({
  baseURL: BACKEND_URL,
  withCredentials: true
})

AxiosInstance.interceptors.request.use((config) => {
  const accessToken = useAuthStore.getState().accessToken

  if (accessToken) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${accessToken}`
  }

  return config
})

let isRefreshing = false
let queue: QueueItem[] = []

const processQueue = (error: any, token: string | null = null) => {
  queue.forEach((prom) => {
    if (error || !token) {
      prom.reject(error)
    } else {
      prom.resolve(token)
    }
  })
  queue = []
}

/**
 * Helper to get refresh token from the secure store (main process).
 * Falls back gracefully if electron IPC isn't available.
 */
async function getSecureRefreshToken(): Promise<string | null> {
  try {
    const electronAPI = (window as any).electron?.ipcRenderer
    if (electronAPI) {
      return (await electronAPI.invoke('secure-get-refresh-token')) || null
    }
  } catch {
    // Ignore — running outside Electron (e.g., browser dev)
  }
  return null
}

async function setSecureRefreshToken(token: string): Promise<void> {
  try {
    const electronAPI = (window as any).electron?.ipcRenderer
    if (electronAPI) {
      await electronAPI.invoke('secure-set-refresh-token', token)
    }
  } catch {
    // Ignore
  }
}

async function clearSecureRefreshToken(): Promise<void> {
  try {
    const electronAPI = (window as any).electron?.ipcRenderer
    if (electronAPI) {
      await electronAPI.invoke('secure-clear-refresh-token')
    }
  } catch {
    // Ignore
  }
}

AxiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as CustomAxiosRequestConfig

    if (
      error.response?.status === 401 &&
      !originalRequest?._retry &&
      !originalRequest?.url?.includes('/refresh-token') &&
      !originalRequest?.url?.includes('/users/login')
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          queue.push({
            resolve: (token: string) => {
              originalRequest.headers = originalRequest.headers || {}
              originalRequest.headers.Authorization = `Bearer ${token}`
              resolve(AxiosInstance(originalRequest))
            },
            reject: (err: any) => reject(err)
          })
        })
      }

      originalRequest._retry = true
      isRefreshing = true

      try {
        const currentRefreshToken = await getSecureRefreshToken()

        if (!currentRefreshToken) {
          throw new Error('No refresh token found in secure storage.')
        }

        const res = await axios.post(`${BACKEND_URL}/users/refresh-token`, {
          refreshToken: currentRefreshToken
        })

        const newAccessToken = res.data.accessToken

        if (res.data.refreshToken) {
          await setSecureRefreshToken(res.data.refreshToken)
        }

        useAuthStore.getState().setAccessToken(newAccessToken)

        processQueue(null, newAccessToken)

        originalRequest.headers = originalRequest.headers || {}
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`

        return AxiosInstance(originalRequest)
      } catch (err) {
        processQueue(err, null)

        useAuthStore.getState().logout()
        await clearSecureRefreshToken()
        window.location.hash = '#/login'

        return Promise.reject(err)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  }
)

export default AxiosInstance
