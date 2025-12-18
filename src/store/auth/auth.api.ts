import { buildUrl, ENDPOINTS, fetchData } from '@/utils'
import { type ApiResponse } from '../types'
import { type LoginRequest, type LoginResponse } from './auth.types'

export const authApi = {
  login: async (request: LoginRequest): Promise<ApiResponse<LoginResponse>> => {
    const url = buildUrl({ endpoint: ENDPOINTS.AUTH.LOGIN })
    return await fetchData(url, {
      method: 'POST',
      body: JSON.stringify(request)
    })
  },

  checkToken: async (): Promise<ApiResponse<LoginResponse>> => {
    const url = buildUrl({ endpoint: ENDPOINTS.AUTH.VERIFY })
    return await fetchData(url)
  },

  logout: async (): Promise<ApiResponse> => {
    const url = buildUrl({ endpoint: ENDPOINTS.AUTH.LOGOUT })
    return await fetchData(url, {
      method: 'POST'
    })
  }
}
