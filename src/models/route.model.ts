import { ROLES } from './roles'

export enum PublicRoutes {
    LANDING = '/',
    LOGIN = '/login',
    CLIENT_REGISTER = '/app/register',
    FORGOT_PASSWORD = '/forgot-password',
    RESET_PASSWORD = '/auth/reset-password'
}

export enum ClientRoutes {
    DASHBOARD = '/app/dashboard',
    PROFILE = '/app/profile',
    SETTINGS = '/app/settings'
}

export enum AdminRoutes {
    DASHBOARD = '/admin/dashboard',
    USERS = '/admin/users',
    ROLES = '/admin/roles',
    ANALYTICS = '/admin/analytics',
    TENANT_ANALYTICS = '/admin/tenant-analytics',
    SETTINGS = '/admin/settings',
    TENANTS = '/admin/tenants',
    KNOWLEDGE_BASE = '/admin/knowledge-base'
}

export interface Route {
    path: ClientRoutes | AdminRoutes | PublicRoutes | '/*'
    element: JSX.Element | JSX.Element[]
    requiredRole?: ROLES
}