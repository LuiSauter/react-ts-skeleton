import { type ApiResponse } from '../types'
import { type UserModel } from '../user/user.types'

export interface AuthState {
  isAuthenticated: boolean
  accessToken: string | null
  isLoading: boolean
  authError: string | null
  authMessage: string | null
  onAuthSuccess?: () => void
  onAuthError?: (error: string) => void
}

export interface AuthActions {
  login: (request: LoginRequest) => Promise<ApiResponse<LoginResponse>>
  logout: () => Promise<void>
  checkToken: () => Promise<boolean>
}

export type AuthSlice = AuthState & AuthActions

export interface LoginResponse extends UserModel {
  accessToken: string
}

export interface LoginRequest {
  email: string
  password: string
}
