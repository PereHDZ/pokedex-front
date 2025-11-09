import { Navigate, Route, Routes } from 'react-router-dom'
import { HOME_URL, INDEX_URL } from '../utils/url'
import { HomePage } from '../features/home/pages/home-page'

export function AppRoutes() {
  return (
    <Routes>
      <Route>
        <Route path={ INDEX_URL } element={ <Navigate to={ HOME_URL } replace /> } />
        <Route path={ HOME_URL } element={ <HomePage /> } />
      </Route>
    </Routes>
  )
}