import { create } from 'zustand'
import { type StoreState } from './types'
import { createAuthSlice } from './auth/auth.store'
import { createUserSlice } from './user/user.store'

export const useStore = create<StoreState>((set, get, api) => ({
  auth: createAuthSlice(set, get, api),
  user: createUserSlice(set, get, api)
}))

export type { StoreState, ApiResponse } from './types'
export type { 
  AuthSlice, 
  LoginRequest, 
  LoginResponse
} from './auth/auth.types'
export type { 
  UserSlice, 
  UserModel, 
  CreateUserRequest, 
  UpdateUserRequest,
  FetchUsersOptions 
} from './user/user.types'
