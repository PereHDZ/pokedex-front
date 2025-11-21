import { fetchAPI } from "@/services/apollo-client";
import type { Pokemon } from "@/types/pokemon/pokemon";

const GET_POKEMON_BY_DEX_NUM_QUERY = `
  query GetPokemonByDexNum($dexNum: String!) {
    pokemon(dexNum: $dexNum) {
      identification
      dexNum
      name {
        en
        es
      }
      gen
    }
  }
`;

export const getPokemonByDexNum = async (dexNum: string) => {
  const data = await fetchAPI<{ pokemon: Pokemon }>(GET_POKEMON_BY_DEX_NUM_QUERY, { dexNum });
  return data.pokemon
}