import { fetchAPI } from '../../../services/apollo-client';
import type { Pokemon } from '../../../types/pokemon/pokemon';

const GET_POKEMON_BY_GEN = `
  query GetPokemonByGen($gen: String) {
    pokemons(gen: $gen) {
      id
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
  console.log('gen: ', gen)
  const data = await fetchAPI<{ pokemons: Pick<Pokemon, 'dexNum' | 'name' | 'typing'>[] | undefined }>(GET_POKEMON_BY_GEN, { gen });
  return data.pokemons
}