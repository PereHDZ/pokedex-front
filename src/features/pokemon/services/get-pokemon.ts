import { fetchAPI } from "@/services/apollo-client";
import { POKEMON_FIELDS } from "../utils/graphql-constants";
import type { Pokemon } from "@/types/pokemon/pokemon";

const GET_POKEMON_QUERY = `
  query GetPokemon($identification: String!) {
    pokemon(identification: $identification) {
      ${POKEMON_FIELDS}
    }
  }
`;

export const getPokemon = async (identification: string) => {
  const data = await fetchAPI<{ pokemon: Pokemon }>(GET_POKEMON_QUERY, { identification });
  return data.pokemon
}