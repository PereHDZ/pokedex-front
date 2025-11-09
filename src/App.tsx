import './App.css'
import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from './routes/app-routes'
import { Toaster } from 'sonner'

function App() {
  return (
    <div>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>

      <Toaster
        richColors
        position="top-right"
        closeButton
        duration={5000}
      />
    </div>
  )
}

export default App
