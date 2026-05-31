import { Route, Routes as BaseRoutes } from 'react-router-dom'
import { PublicRoutes, ClientRoutes, AdminRoutes } from '../utils/routes.utils'
import ProtectedRoute from './protectedRoute'
import ClientPrivateRoutes from './client.routes'
import AdminPrivateRoutes from './admin.routes'
import { lazy } from 'react'
import UnknownRouteHandler from '@/components/unknown-route/UnknownRouteHandler'

const LandingPage = lazy(() => import('@/pages/landing'))
const ClientLogin = lazy(() => import('@/pages/client/login'))
const ClientRegister = lazy(() => import('@/pages/client/register'))
const AdminLogin = lazy(() => import('@/pages/admin/login'))

const Routes = () => {
  return (
    <BaseRoutes>
      <Route path={PublicRoutes.LANDING} element={<LandingPage />} />

      <Route element={<ProtectedRoute redirectTo={ClientRoutes.DASHBOARD} />}>
        <Route path={PublicRoutes.CLIENT_LOGIN} element={<ClientLogin />} />
        <Route
          path={PublicRoutes.CLIENT_REGISTER}
          element={<ClientRegister />}
        />
      </Route>

      <Route element={<ProtectedRoute redirectTo={AdminRoutes.DASHBOARD} />}>
        <Route path={PublicRoutes.ADMIN_LOGIN} element={<AdminLogin />} />
      </Route>

      <Route
        element={
          <ProtectedRoute
            isPrivate
            userType="client"
            redirectTo={PublicRoutes.CLIENT_LOGIN}
          />
        }
      >
        <Route path="/app/*" element={<ClientPrivateRoutes />} />
      </Route>

      <Route
        element={
          <ProtectedRoute
            isPrivate
            userType="admin"
            redirectTo={PublicRoutes.ADMIN_LOGIN}
          />
        }
      >
        <Route path="/admin/*" element={<AdminPrivateRoutes />} />
      </Route>

      <Route path="*" element={<UnknownRouteHandler />} />
    </BaseRoutes>
  )
}

export default Routes
