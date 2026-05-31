import { BrowserRouter } from 'react-router-dom'
import { SWRConfig } from 'swr'
import { ThemeProvider } from './context/themeContext'
import Routes from './routes'
import { StoreProvider } from './store/provider'

function App() {
  return (
    <StoreProvider>
      <ThemeProvider>
        <SWRConfig value={{ revalidateOnFocus: false }}>
          <BrowserRouter>
            <Routes />
          </BrowserRouter>
        </SWRConfig>
      </ThemeProvider>
    </StoreProvider>
  )
}

export default App
