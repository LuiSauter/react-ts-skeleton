import { buildUrl, ENDPOINTS, fetchData, generateQueryParams } from '@/utils'
import { type ApiResponse } from '../types'
import { type UserModel, type CreateUserRequest, type UpdateUserRequest, type FetchUsersOptions } from './user.types'
import { Order } from '@/models'

export const userApi = {
  getAll: async (options?: FetchUsersOptions): Promise<ApiResponse<UserModel[]>> => {
    const queryParams = options ? generateQueryParams({
      offset: options.offset || 0,
      limit: options.limit || 10,
      order: options.order as Order.asc ?? Order.asc,
      attr: options.attr,
      value: options.value
    }) : ''
    
    const url = buildUrl({ 
      endpoint: ENDPOINTS.USER.LIST,
      query: queryParams
    })
    
    return await fetchData(url)
  },

  getById: async (id: string): Promise<ApiResponse<UserModel>> => {
    const url = buildUrl({ 
      endpoint: ENDPOINTS.USER.DETAIL,
      id
    })
    
    return await fetchData(url)
  },

  create: async (user: CreateUserRequest): Promise<ApiResponse<UserModel>> => {
    const url = buildUrl({ endpoint: ENDPOINTS.USER.CREATE })
    
    return await fetchData(url, {
      method: 'POST',
      body: JSON.stringify(user)
    })
  },

  update: async (id: string, user: UpdateUserRequest): Promise<ApiResponse<UserModel>> => {
    const url = buildUrl({ 
      endpoint: ENDPOINTS.USER.UPDATE,
      id
    })
    
    return await fetchData(url, {
      method: 'PATCH',
      body: JSON.stringify(user)
    })
  },

  delete: async (id: string): Promise<ApiResponse> => {
    const url = buildUrl({ 
      endpoint: ENDPOINTS.USER.DELETE,
      id
    })
    
    return await fetchData(url, {
      method: 'DELETE'
    })
  }
}
