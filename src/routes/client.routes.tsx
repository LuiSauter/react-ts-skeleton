import { Navigate, Route, Routes } from 'react-router-dom'
import { lazy } from 'react'
import { ClientAllRoutes, ClientRoutes } from '@/utils'

const ClientLayout = lazy(() => import('@/layout/client'))

const ClientPrivateRoutes = () => {
  return (
    <Routes>
      <Route element={<ClientLayout />}>
        <Route path='/' element={<Navigate to={ClientRoutes.DASHBOARD} replace />} />
        {ClientAllRoutes.map(({ element, path }, index) => (
          <Route key={index} path={path} element={element} />
        ))}
      </Route>
    </Routes>
  )
}

export default ClientPrivateRoutes
