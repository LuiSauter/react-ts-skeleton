import { STORAGE_TOKEN } from '.'
import { type FilterOptions } from '../models'
import { ResponseError } from './response-error.utils'

export const generateQueryParams = (filterOptions: FilterOptions): string => {
  const { offset, limit, order, attr, value } = filterOptions

  const queryParams = new URLSearchParams({
    offset: offset.toString(),
    limit: limit.toString(),
    order: order.toString()
  })

  if (attr && value) {
    queryParams.append('attr', attr)
    queryParams.append('value', value)
  }

  return queryParams.toString()
}

export const handleResponseErrors = async (response: Response) => {
  if (!response.ok) {
    const errorResponse = await response.json()
    const errorMessage = errorResponse.message || errorResponse.error || 'Error en la solicitud'
    const error = new ResponseError(errorMessage, errorResponse)
    throw error
  }
}

export const fetchData = async (url: string, options?: RequestInit) => {
  const token = localStorage.getItem(STORAGE_TOKEN)
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options?.headers as Record<string, string>) || {})
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const requestOptions: RequestInit = {
    ...options,
    headers
  }

  const response = await fetch(url, requestOptions)
  await handleResponseErrors(response)
  return await response.json()
}
