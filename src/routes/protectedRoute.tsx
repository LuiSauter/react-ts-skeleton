import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { authStatus } from '@/utils'
import { useAuth } from '@/hooks'
import { useStore } from '@/store'
import { type ChildrenProps } from '@/models'
import Loading from '@/components/shared/loading'

interface ProtectedRouteProps extends Partial<ChildrenProps> {
  isPrivate?: boolean
  userType?: 'client' | 'admin'
  redirectTo?: string
}

const ProtectedRoute = (
  { isPrivate = false, userType, redirectTo = '/app/login', children }: ProtectedRouteProps
) => {
  const { status } = useAuth()
  const { user } = useStore()
  const [render, setRender] = useState(true)

  let subscribe = false
  useEffect(() => {
    !subscribe && setRender(false)
    return () => {
      subscribe = true
    }
  }, [])

  if (render && status === authStatus.loading) {
    console.log(status, 'render')
    return (
      <div className='grid place-content-center place-items-center min-h-screen text-action'>
        <Loading />
      </div>
    )
  }

  if (status === authStatus.unauthenticated && isPrivate) {
    console.log(status, 'navigate')
    return <Navigate to={redirectTo} replace />
  }

  if (status === authStatus.authenticated && !isPrivate) {
    console.log(status, 'navigate')
    return <Navigate to={redirectTo} replace />
  }

  if (isPrivate && userType && user.currentUser) {
    const isAdmin = user.currentUser.role === 'admin'
    if (userType === 'admin' && !isAdmin) {
      return <Navigate to='/app/dashboard' replace />
    }
    if (userType === 'client' && isAdmin) {
      return <Navigate to='/admin/dashboard' replace />
    }
  }

  return children ?? <Outlet />
}

export default ProtectedRoute
