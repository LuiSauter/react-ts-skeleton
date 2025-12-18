import { type AuthSlice } from './auth/auth.types'
import { type UserSlice } from './user/user.types'

export interface BaseModel {
  id: string
  createdAt: string
  updatedAt: string
}

export interface PaginationMeta {
  totalItems: number
  itemCount: number
  itemsPerPage: number
  totalPages: number
  currentPage: number
  next: string | null
  previous: string | null
}

export type ResponseMeta = Partial<PaginationMeta> & Record<string, any>

export interface ResponseError {
  code: string
  details?: string | string[] | Array<Record<string, any>>
}

export interface ApiResponse<T = any> {
  success: boolean
  message: string
  data?: T
  meta?: ResponseMeta
  error?: ResponseError
  timestamp: string
  path: string
}

export interface StoreState {
  auth: AuthSlice
  user: UserSlice
}
