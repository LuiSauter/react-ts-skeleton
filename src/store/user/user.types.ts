import { type BaseModel } from '../types'

export interface UserState {
  currentUser: UserModel | null
  users: UserModel[]
  isLoading: boolean
  error: string | null
  totalCount: number
}

export interface UserActions {
  setCurrentUser: (user: UserModel | null) => void
  fetchUsers: (options?: FetchUsersOptions) => Promise<void>
  fetchUserById: (id: string) => Promise<void>
  createUser: (user: CreateUserRequest) => Promise<void>
  updateUser: (id: string, user: UpdateUserRequest) => Promise<void>
  deleteUser: (id: string) => Promise<void>
  clearError: () => void
}

export type UserSlice = UserState & UserActions

export interface UserModel extends BaseModel {
  nombre: string
  apellido: string
  email: string
  role: string
  gender?: string
  isSuspended?: boolean
}

export interface CreateUserRequest {
  nombre: string
  apellido: string
  email: string
  password: string
  role: string
  gender?: string
}

export interface UpdateUserRequest {
  nombre?: string
  apellido?: string
  email?: string
  password?: string
  role?: string
  gender?: string
}

export interface FetchUsersOptions {
  limit?: number
  offset?: number
  order?: string
  attr?: string
  value?: string
}
