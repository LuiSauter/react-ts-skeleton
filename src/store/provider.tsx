import React, { createContext, useContext, useEffect } from 'react'
import { type StoreApi, type UseBoundStore } from 'zustand'
import { useStore } from './index'
import { type StoreState } from './types'

type StoreContextType = UseBoundStore<StoreApi<StoreState>>

const StoreContext = createContext<StoreContextType | null>(null)

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  let isMounted = true
  useEffect(() => {
    if (isMounted) {
      console.log('StoreProvider mounted')
    }
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <StoreContext.Provider value={useStore}>
      {children}
    </StoreContext.Provider>
  )
}

export const useStoreContext = (): StoreContextType => {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStoreContext must be used within a StoreProvider')
  }

  let isMounted = true
  useEffect(() => {
    if (isMounted) {
      console.log('useStoreContext mounted')
    }

    return () => {
      isMounted = false
    }
  }, [])
  return context
}
