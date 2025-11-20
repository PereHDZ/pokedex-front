import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { HOME_URL, INDEX_URL, POKEMON_URL } from '../utils/url'
import { HomePage } from '../features/home/pages/home-page'
import { PokemonPage } from '@/features/pokemon/pages/pokemon-page'

export function AppRoutes() {
  return (
    <Routes>
      <Route>
        <Route path={ INDEX_URL } element={ <Navigate to={ HOME_URL } replace /> } />
        <Route path={ HOME_URL } element={ <HomePage /> } />
        <Route path={ POKEMON_URL } element={ <Outlet /> }>
          <Route path=':pokemonIdentification' element={ <PokemonPage /> } />
        </Route>
      </Route>
    </Routes>
  )
}