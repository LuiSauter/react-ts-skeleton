import { ClientRoutes, PublicRoutes } from '@/utils'
import { Link, Outlet } from 'react-router-dom'
import { useStore } from '@/store'

const ClientLayout = () => {
  const { auth } = useStore()

  return (
    <div className='flex flex-col h-[100dvh] overflow-hidden'>
      <header className='flex gap-4 p-4 bg-blue-500 text-white'>
        <Link to={PublicRoutes.LANDING}>Landing</Link>
        <Link to={ClientRoutes.DASHBOARD}>Dashboard</Link>
        <Link to={ClientRoutes.PROFILE}>Profile</Link>
        <Link to={ClientRoutes.SETTINGS}>Settings</Link>
        <button onClick={() => auth.logout()}>Logout</button>
      </header>
      <main className='flex-1 overflow-auto'>
        <Outlet />
      </main>
    </div>
  )
}

export default ClientLayout
