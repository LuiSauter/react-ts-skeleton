import { Link } from 'react-router-dom'
import { PublicRoutes } from '@/utils'

const LandingPage = () => {
  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50'>
      <nav className='container mx-auto px-6 py-4'>
        <div className='flex justify-between items-center'>
          <div className='text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
            React Template
          </div>
          <div className='flex gap-4'>
            <Link 
              to={PublicRoutes.CLIENT_LOGIN}
              className='px-4 py-2 text-blue-600 hover:text-blue-700 font-medium transition-colors'
            >
              Client Portal
            </Link>
            <Link 
              to={PublicRoutes.ADMIN_LOGIN}
              className='px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 font-medium transition-colors'
            >
              Admin Access
            </Link>
          </div>
        </div>
      </nav>

      <main className='container mx-auto px-6 py-20'>
        <div className='text-center max-w-4xl mx-auto'>
          <h1 className='text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent'>
            Welcome to React Template
          </h1>
          <p className='text-xl text-gray-600 mb-12 leading-relaxed'>
            This is a modern React template designed to kickstart your projects with a robust structure, seamless routing, and a clean user interface. Whether you're building a client-facing application or an admin dashboard, this template provides the foundation you need to create stunning and functional web applications with ease.
          </p>
          
          <div className='grid md:grid-cols-2 gap-8 mt-16'>
            <div className='p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100'>
              <div className='w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4'>
                <svg className='w-8 h-8 text-blue-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' />
                </svg>
              </div>
              <h3 className='text-2xl font-bold mb-3 text-gray-800'>For Clients</h3>
              <p className='text-gray-600 mb-6'>
                Access personalized dashboards, manage your profile, and interact with our services seamlessly.
              </p>
              <Link 
                to={PublicRoutes.CLIENT_LOGIN}
                className='inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors'
              >
                Client Login
              </Link>
            </div>

            <div className='p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100'>
              <div className='w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4'>
                <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' />
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 12a3 3 0 11-6 0 3 3 0 016 0z' />
                </svg>
              </div>
              <h3 className='text-2xl font-bold mb-3 text-gray-800'>For Administrators</h3>
              <p className='text-gray-600 mb-6'>
                Manage users, oversee system operations, and ensure everything runs smoothly with our admin dashboard.
              </p>
              <Link 
                to={PublicRoutes.ADMIN_LOGIN}
                className='inline-block px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 font-medium transition-colors'
              >
                Admin Login
              </Link>
            </div>
          </div>
        </div>

        <div className='mt-24 text-center'>
          <div className='inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-md'>
            <div className='w-2 h-2 bg-green-500 rounded-full animate-pulse'></div>
            <span className='text-sm text-gray-600'>System operational and secure</span>
          </div>
        </div>
      </main>
    </div>
  )
}

export default LandingPage
