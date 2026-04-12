import { useEffect } from 'react'
import { useAuthStore } from '../store/auth-store'
import AxiosInstance from '../config/AxiosInstance'
import { SecureTokenStore } from '../main'

export default function AuthInitializer() {
  const setAccessToken = useAuthStore((s) => s.setAccessToken)
  const setIsAuthInitialized = useAuthStore((s: any) => s.setIsAuthInitialized)

  useEffect(() => {
    const init = async () => {
      try {
        const storedRefreshToken = await SecureTokenStore.getRefreshToken()

        if (!storedRefreshToken) {
          setAccessToken(null)
          return
        }

        const res = await AxiosInstance.post('/users/refresh-token', {
          refreshToken: storedRefreshToken
        })

        const accessToken = res.data.accessToken
        setAccessToken(accessToken)

        if (res.data.refreshToken) {
          await SecureTokenStore.setRefreshToken(res.data.refreshToken)
        }
      } catch (err) {
        setAccessToken(null)
        await SecureTokenStore.clearRefreshToken()
      } finally {
        if (setIsAuthInitialized) setIsAuthInitialized(true)
      }
    }

    init()
  }, [setAccessToken, setIsAuthInitialized])

  return null
}
