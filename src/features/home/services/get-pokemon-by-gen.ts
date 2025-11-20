import { fetchAPI } from '../../../services/apollo-client';
import type { Pokemon } from '../../../types/pokemon/pokemon';

const GET_POKEMON_BY_GEN_QUERY = `
  query GetPokemonByGen($gen: String) {
    pokemons(gen: $gen, baseForm: true) {
      identification
      dexNum
      name {
        es
        en
      }
      typing {
        name
      }
    }
  }
`;

export const getPokemonByGen = async (gen: string) => {
  const data = await fetchAPI<{ 
    pokemons: Pick<Pokemon, 'dexNum' | 'name' | 'typing'>[] | undefined }>
      (GET_POKEMON_BY_GEN_QUERY, { gen, baseForm: true });
  return data.pokemons
}