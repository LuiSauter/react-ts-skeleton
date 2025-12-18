import { Navigate, Route, Routes } from 'react-router-dom'
import { lazy } from 'react'
import { AdminAllRoutes, AdminRoutes } from '@/utils'

const AdminLayout = lazy(() => import('@/layout/admin'))

const AdminPrivateRoutes = () => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path='/' element={<Navigate to={AdminRoutes.DASHBOARD} replace />} />
        {AdminAllRoutes.map(({ element, path }, index) => (
          <Route key={index} path={path} element={element} />
        ))}
      </Route>
    </Routes>
  )
}

export default AdminPrivateRoutes
