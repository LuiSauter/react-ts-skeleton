import { AppConfig } from '../config'

export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    VERIFY: '/auth/checkToken',
    LOGOUT: '/auth/logout',
    RECOVER_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password'
  },
  USER: {
    LIST: '/users',
    DETAIL: '/users',
    CREATE: '/users',
    UPDATE: '/users',
    DELETE: '/users'
  }
}

export const API_BASEURL = AppConfig.API_URL

export const buildUrl = ({
  endpoint,
  id = undefined,
  query = undefined
}: {
  endpoint: string
  id?: string
  query?: string
}) => {
  const cleanedBaseUrl = API_BASEURL.endsWith('/')
    ? API_BASEURL.slice(0, -1)
    : API_BASEURL

  const cleanedEndpoint =
    endpoint.startsWith('/') || endpoint === '' ? endpoint : `/${endpoint}`

  const url = `${cleanedBaseUrl}${cleanedEndpoint}${id ? `/${id}` : ''}${
    query ? `?${query}` : ''
  }`

  return url
}
