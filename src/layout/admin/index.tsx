import { AdminRoutes, PublicRoutes } from '@/utils'
import { Link, Outlet } from 'react-router-dom'
import { useStore } from '@/store'

const AdminLayout = () => {
  const { auth } = useStore()

  return (
    <div className='flex flex-col h-[100dvh] overflow-hidden'>
      <header className='flex gap-4 p-4 bg-gray-800 text-white'>
        <Link to={PublicRoutes.LANDING}>Landing</Link>
        <Link to={AdminRoutes.DASHBOARD}>Dashboard</Link>
        <Link to={AdminRoutes.USERS}>Users</Link>
        <Link to={AdminRoutes.ANALYTICS}>Analytics</Link>
        <Link to={AdminRoutes.SETTINGS}>Settings</Link>
        <button onClick={() => auth.logout()}>Logout</button>
      </header>
      <main className='flex-1 overflow-auto'>
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
