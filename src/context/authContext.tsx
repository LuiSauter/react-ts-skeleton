import { createContext, useEffect, useState } from 'react'
import { STORAGE_TOKEN, authStatus, getStorage } from '../utils'
import { type AuthContextState } from '../models'
import { type ChildrenProps } from '@/models/common.model'
import { useStore } from '@/store'

export const AuthContext = createContext<AuthContextState>({} as AuthContextState)

export const AuthProvider = ({ children }: ChildrenProps) => {
  const [status, setStatus] = useState<authStatus>(authStatus.loading)
  const [error, setError] = useState<string[]>([])
  const { auth } = useStore()

  useEffect(() => {
    if (error.length > 0) {
      const timer = setTimeout(() => {
        setError([])
      }, 5000)
      return () => { clearTimeout(timer) }
    }
  }, [error])

  useEffect(() => {
    const checkAuthStatus = async () => {
      const accessToken = getStorage(STORAGE_TOKEN)
      if (!accessToken) {
        setStatus(authStatus.unauthenticated)
        return
      }

      try {
        const isValid = await auth.checkToken()
        setStatus(isValid ? authStatus.authenticated : authStatus.unauthenticated)
      } catch {
        setStatus(authStatus.unauthenticated)
      }
    }
    
    checkAuthStatus()
  }, [])

  return (
    <AuthContext.Provider value={{ status, error }}>
      {children}
    </AuthContext.Provider>
  )
}
