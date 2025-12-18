import { Suspense } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { SWRConfig } from 'swr'
import { ThemeProvider } from './context/themeContext'
import { AuthProvider } from './context/authContext'
import Loading from './components/shared/loading'
import Routes from './routes'

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <SWRConfig value={{ revalidateOnFocus: false }}>
          <Suspense fallback={
            <div className='grid place-content-center place-items-center min-h-screen text-action'>
              <Loading />
            </div>
          }>
            <BrowserRouter>
              <Routes />
            </BrowserRouter>
          </Suspense>
        </SWRConfig>
      </ThemeProvider>
    </AuthProvider>
  )
}

export default App
