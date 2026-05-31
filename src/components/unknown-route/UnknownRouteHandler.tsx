import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { useStore } from '@/store'
import { ROLES } from '@/models/roles'
import { AdminRoutes, ClientRoutes } from '@/models'

const NotFound = React.lazy(() => import('@/components/not-found'))

const UnknownRouteHandler = (): JSX.Element | null => {
  const { auth, user } = useStore()
  const { pathname } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (!auth?.isAuthenticated) {
      void navigate('/login', { replace: true })
      return
    }

    if (!pathname.startsWith('/admin') && !pathname.startsWith('/app')) {
      const roleName = user?.currentUser?.role || ''
      const isSuperAdmin = roleName === ROLES.SUPER_ADMIN
      const isAdmin = roleName === ROLES.ADMIN
      const dest = isSuperAdmin
        ? AdminRoutes.ANALYTICS
        : isAdmin
          ? AdminRoutes.USERS
          : ClientRoutes.DASHBOARD
      void navigate(dest, { replace: true })
    }
  }, [auth, navigate, pathname, user])

  if (
    auth?.isAuthenticated &&
    (pathname.startsWith('/admin') || pathname.startsWith('/app'))
  ) {
    return (
      <React.Suspense fallback={null}>
        <NotFound />
      </React.Suspense>
    )
  }

  return null
}

export default UnknownRouteHandler
