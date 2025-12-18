import { createElement, lazy } from 'react'

export enum PublicRoutes {
  LANDING = '/',
  CLIENT_LOGIN = '/app/login',
  CLIENT_REGISTER = '/app/register',
  ADMIN_LOGIN = '/admin/login'
}

export enum ClientRoutes {
  DASHBOARD = '/app/dashboard',
  PROFILE = '/app/profile',
  SETTINGS = '/app/settings'
}

export enum AdminRoutes {
  DASHBOARD = '/admin/dashboard',
  USERS = '/admin/users',
  ANALYTICS = '/admin/analytics',
  SETTINGS = '/admin/settings'
}

const ClientDashboard = lazy(() => import('@/pages/client/dashboard'))
const ClientProfile = lazy(() => import('@/pages/client/profile'))
const ClientSettings = lazy(() => import('@/pages/client/settings'))

const AdminDashboard = lazy(() => import('@/pages/admin/dashboard'))
const AdminUsers = lazy(() => import('@/pages/admin/users'))
const AdminAnalytics = lazy(() => import('@/pages/admin/analytics'))
const AdminSettings = lazy(() => import('@/pages/admin/settings'))

const NotFound = lazy(() => import('@/components/not-found'))

export const ClientAllRoutes = [
  {
    path: ClientRoutes.DASHBOARD,
    element: createElement(ClientDashboard)
  },
  {
    path: ClientRoutes.PROFILE,
    element: createElement(ClientProfile)
  },
  {
    path: ClientRoutes.SETTINGS,
    element: createElement(ClientSettings)
  },
  {
    path: '/*',
    element: createElement(NotFound)
  }
]

export const AdminAllRoutes = [
  {
    path: AdminRoutes.DASHBOARD,
    element: createElement(AdminDashboard)
  },
  {
    path: AdminRoutes.USERS,
    element: createElement(AdminUsers)
  },
  {
    path: AdminRoutes.ANALYTICS,
    element: createElement(AdminAnalytics)
  },
  {
    path: AdminRoutes.SETTINGS,
    element: createElement(AdminSettings)
  },
  {
    path: '/*',
    element: createElement(NotFound)
  }
]
