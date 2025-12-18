import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PublicRoutes } from '@/utils'

const ClientLogin = (): JSX.Element => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 1000)
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center p-6'>
      <div className='w-full max-w-md'>
        <div className='text-center mb-8'>
          <Link to={PublicRoutes.LANDING} className='inline-block mb-4'>
            <div className='text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
              DevHooh
            </div>
          </Link>
          <h1 className='text-3xl font-bold text-gray-800 mb-2'>Client Portal</h1>
          <p className='text-gray-600'>Sign in to access your dashboard</p>
        </div>

        <div className='bg-white rounded-2xl shadow-xl p-8 border border-gray-100'>
          <form onSubmit={handleSubmit} className='space-y-6'>
            <div>
              <label htmlFor='email' className='block text-sm font-medium text-gray-700 mb-2'>
                Email Address
              </label>
              <input
                id='email'
                type='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none'
                placeholder='you@example.com'
                required
              />
            </div>

            <div>
              <label htmlFor='password' className='block text-sm font-medium text-gray-700 mb-2'>
                Password
              </label>
              <input
                id='password'
                type='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none'
                placeholder='••••••••'
                required
              />
            </div>

            <div className='flex items-center justify-between text-sm'>
              <label className='flex items-center gap-2 cursor-pointer'>
                <input type='checkbox' className='w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500' />
                <span className='text-gray-600'>Remember me</span>
              </label>
              <a href='#' className='text-blue-600 hover:text-blue-700 font-medium'>
                Forgot password?
              </a>
            </div>

            <button
              type='submit'
              disabled={isLoading}
              className='w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed'
            >
              {isLoading ? (
                <span className='flex items-center justify-center gap-2'>
                  <svg className='animate-spin h-5 w-5' viewBox='0 0 24 24'>
                    <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' fill='none' />
                    <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z' />
                  </svg>
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className='mt-6 text-center'>
            <Link to={PublicRoutes.LANDING} className='text-sm text-gray-500 hover:text-gray-700'>
              ← Back to home
            </Link>
          </div>
        </div>

        <div className='mt-6 text-center text-sm text-gray-500'>
          <p>Need administrator access?{' '}
            <Link to={PublicRoutes.ADMIN_LOGIN} className='text-gray-700 hover:text-gray-900 font-medium'>
              Admin login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default ClientLogin
