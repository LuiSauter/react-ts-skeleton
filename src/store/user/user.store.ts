import { type StateCreator } from 'zustand'
import { type StoreState } from '../types'
import { type UserSlice, type CreateUserRequest, type UpdateUserRequest, type FetchUsersOptions, type UserModel } from './user.types'
import { userApi } from './user.api'

export const createUserSlice: StateCreator<
  StoreState,
  [],
  [],
  UserSlice
> = (set) => {
  return {
    currentUser: null,
    users: [],
    isLoading: false,
    error: null,
    totalCount: 0,

    setCurrentUser: (user: UserModel | null) => {
      set((state) => ({
        user: {
          ...state.user,
          currentUser: user
        }
      }))
    },

    fetchUsers: async (options?: FetchUsersOptions) => {
      set((state) => ({
        user: {
          ...state.user,
          isLoading: true,
          error: null
        }
      }))

      try {
        const response = await userApi.getAll(options)
        
        if (response.success) {
          set((state) => ({
            user: {
              ...state.user,
              users: response.data || [],
              totalCount: response.meta?.totalItems || 0,
              isLoading: false,
              error: null
            }
          }))
        }
      } catch (error: any) {
        const errorMessage = error?.message || 'Error al obtener usuarios'
        
        set((state) => ({
          user: {
            ...state.user,
            isLoading: false,
            error: errorMessage
          }
        }))
      }
    },

    fetchUserById: async (id: string) => {
      set((state) => ({
        user: {
          ...state.user,
          isLoading: true,
          error: null
        }
      }))

      try {
        const response = await userApi.getById(id)
        
        if (response.success) {
          set((state) => ({
            user: {
              ...state.user,
              currentUser: response.data || null,
              isLoading: false,
              error: null
            }
          }))
        }
      } catch (error: any) {
        const errorMessage = error?.message || 'Error al obtener usuario'
        
        set((state) => ({
          user: {
            ...state.user,
            isLoading: false,
            error: errorMessage
          }
        }))
      }
    },

    createUser: async (user: CreateUserRequest) => {
      set((state) => ({
        user: {
          ...state.user,
          isLoading: true,
          error: null
        }
      }))

      try {
        const response = await userApi.create(user)
        
        if (response.success) {
          set((state) => ({
            user: {
              ...state.user,
              users: response.data ? [...state.user.users, response.data] : state.user.users,
              isLoading: false,
              error: null
            }
          }))
        }
      } catch (error: any) {
        const errorMessage = error?.message || 'Error al crear usuario'
        
        set((state) => ({
          user: {
            ...state.user,
            isLoading: false,
            error: errorMessage
          }
        }))
        
        throw error
      }
    },

    updateUser: async (id: string, user: UpdateUserRequest) => {
      set((state) => ({
        user: {
          ...state.user,
          isLoading: true,
          error: null
        }
      }))

      try {
        const response = await userApi.update(id, user)
        
        if (response.success) {
          set((state) => ({
            user: {
              ...state.user,
              users: state.user.users.map(u => 
                u.id === id && response.data ? response.data : u
              ),
              currentUser: state.user.currentUser?.id === id && response.data 
                ? response.data 
                : state.user.currentUser,
              isLoading: false,
              error: null
            }
          }))
        }
      } catch (error: any) {
        const errorMessage = error?.message || 'Error al actualizar usuario'
        
        set((state) => ({
          user: {
            ...state.user,
            isLoading: false,
            error: errorMessage
          }
        }))
        
        throw error
      }
    },

    deleteUser: async (id: string) => {
      set((state) => ({
        user: {
          ...state.user,
          isLoading: true,
          error: null
        }
      }))

      try {
        const response = await userApi.delete(id)
        
        if (response.success) {
          set((state) => ({
            user: {
              ...state.user,
              users: state.user.users.filter(u => u.id !== id),
              currentUser: state.user.currentUser?.id === id 
                ? null 
                : state.user.currentUser,
              isLoading: false,
              error: null
            }
          }))
        }
      } catch (error: any) {
        const errorMessage = error?.message || 'Error al eliminar usuario'
        
        set((state) => ({
          user: {
            ...state.user,
            isLoading: false,
            error: errorMessage
          }
        }))
        
        throw error
      }
    },

    clearError: () => {
      set((state) => ({
        user: {
          ...state.user,
          error: null
        }
      }))
    }
  }
}
