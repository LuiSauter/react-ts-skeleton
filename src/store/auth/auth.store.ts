import { type StateCreator } from 'zustand'
import { type StoreState } from '../types'
import { type LoginRequest, type AuthSlice } from './auth.types'
import { authApi } from './auth.api'
import { getStorage, removeStorage, setStorage, STORAGE_TOKEN } from '@/utils'

export const createAuthSlice: StateCreator<
  StoreState,
  [],
  [],
  AuthSlice
> = (set, get) => {
  return {
    accessToken: getStorage(STORAGE_TOKEN),
    isAuthenticated: false,
    isLoading: false,
    authError: null,
    authMessage: null,
    onAuthSuccess: undefined,
    onAuthError: undefined,

    login: async (request: LoginRequest) => {
      set((state) => ({
        auth: {
          ...state.auth,
          isLoading: true,
          authError: null,
          authMessage: null
        }
      }))

      try {
        const response = await authApi.login(request)

        if (response.success && response.data) {
          const { accessToken, ...user } = response.data
          
          setStorage(STORAGE_TOKEN, accessToken)
          
          set((state) => ({
            auth: {
              ...state.auth,
              accessToken,
              isAuthenticated: true,
              isLoading: false,
              authError: null,
              authMessage: response.message
            },
            user: {
              ...state.user,
              currentUser: user
            }
          }))

          get().auth.onAuthSuccess?.()
        }

        return response
      } catch (error: any) {
        const errorMessage = error?.message || 'Error al iniciar sesión'
        
        set((state) => ({
          auth: {
            ...state.auth,
            isLoading: false,
            authError: errorMessage,
            authMessage: null
          }
        }))

        get().auth.onAuthError?.(errorMessage)
        
        throw error
      }
    },

    logout: async () => {
      try {
        await authApi.logout()
      } catch (error) {
        console.error('Error during logout:', error)
      } finally {
        removeStorage(STORAGE_TOKEN)
        
        set((state) => ({
          auth: {
            ...state.auth,
            accessToken: null,
            isAuthenticated: false,
            authError: null,
            authMessage: null
          },
          user: {
            ...state.user,
            currentUser: null
          }
        }))
      }
    },

    checkToken: async () => {
      const token = getStorage(STORAGE_TOKEN)
      
      if (!token) {
        set((state) => ({
          auth: {
            ...state.auth,
            isAuthenticated: false,
            accessToken: null
          },
          user: {
            ...state.user,
            currentUser: null
          }
        }))
        return false
      }

      set((state) => ({
        auth: {
          ...state.auth,
          isLoading: true
        }
      }))

      try {
        const response = await authApi.checkToken()
        
        if (response.success && response.data) {
          const { accessToken, ...user } = response.data
          
          set((state) => ({
            auth: {
              ...state.auth,
              accessToken,
              isAuthenticated: true,
              isLoading: false,
              authError: null
            },
            user: {
              ...state.user,
              currentUser: user
            }
          }))

          return true
        }

        throw new Error('Token inválido')
      } catch (error: any) {
        removeStorage(STORAGE_TOKEN)
        
        set((state) => ({
          auth: {
            ...state.auth,
            accessToken: null,
            isAuthenticated: false,
            isLoading: false,
            authError: null
          },
          user: {
            ...state.user,
            currentUser: null
          }
        }))

        return false
      }
    }
  }
}
