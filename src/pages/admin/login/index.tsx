import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PublicRoutes } from '@/utils'

const AdminLogin = (): JSX.Element => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 1000)
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center p-6'>
      <div className='w-full max-w-md'>
        <div className='text-center mb-8'>
          <Link to={PublicRoutes.LANDING} className='inline-block mb-4'>
            <div className='text-3xl font-bold bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent'>
              DevHooh
            </div>
          </Link>
          <div className='inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full border border-gray-200 mb-4'>
            <svg className='w-5 h-5 text-yellow-600' fill='currentColor' viewBox='0 0 20 20'>
              <path fillRule='evenodd' d='M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z' clipRule='evenodd' />
            </svg>
            <span className='text-sm text-gray-700 font-medium'>Administrator Access</span>
          </div>
          <h1 className='text-3xl font-bold text-gray-800 mb-2'>System Login</h1>
          <p className='text-gray-600'>Enter your credentials to continue</p>
        </div>

        <div className='bg-white rounded-2xl shadow-xl p-8 border border-gray-100'>
          <form onSubmit={handleSubmit} className='space-y-6'>
            <div>
              <label htmlFor='admin-email' className='block text-sm font-medium text-gray-700 mb-2'>
                Administrator Email
              </label>
              <input
                id='admin-email'
                type='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all outline-none'
                placeholder='admin@devhooh.com'
                required
              />
            </div>

            <div>
              <label htmlFor='admin-password' className='block text-sm font-medium text-gray-700 mb-2'>
                Password
              </label>
              <input
                id='admin-password'
                type='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all outline-none'
                placeholder='••••••••'
                required
              />
            </div>

            <div className='flex items-center justify-between text-sm'>
              <label className='flex items-center gap-2 cursor-pointer'>
                <input type='checkbox' className='w-4 h-4 text-gray-600 border-gray-300 rounded focus:ring-gray-500' />
                <span className='text-gray-600'>Remember this device</span>
              </label>
            </div>

            <button
              type='submit'
              disabled={isLoading}
              className='w-full py-3 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-900 focus:ring-4 focus:ring-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed'
            >
              {isLoading ? (
                <span className='flex items-center justify-center gap-2'>
                  <svg className='animate-spin h-5 w-5' viewBox='0 0 24 24'>
                    <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' fill='none' />
                    <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z' />
                  </svg>
                  Authenticating...
                </span>
              ) : (
                <span className='flex items-center justify-center gap-2'>
                  <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' />
                  </svg>
                  Secure Sign In
                </span>
              )}
            </button>
          </form>

          <div className='mt-6 text-center'>
            <Link to={PublicRoutes.LANDING} className='text-sm text-gray-500 hover:text-gray-700'>
              ← Back to home
            </Link>
          </div>
        </div>

        <div className='mt-6 text-center'>
          <div className='inline-flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-gray-200 shadow-sm'>
            <svg className='w-4 h-4 text-green-500' fill='currentColor' viewBox='0 0 20 20'>
              <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z' clipRule='evenodd' />
            </svg>
            <span className='text-xs text-gray-600'>Secure connection established</span>
          </div>
        </div>

        <div className='mt-4 text-center text-sm text-gray-500'>
          <p>Looking for client portal?{' '}
            <Link to={PublicRoutes.CLIENT_LOGIN} className='text-gray-700 hover:text-gray-900 font-medium'>
              Client login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin
