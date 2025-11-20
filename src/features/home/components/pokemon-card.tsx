import { Card } from "@/components/ui/card";
import type { Pokemon } from "@/types/pokemon/pokemon";
import { PokemonCardHeader } from "./pokemon-card-header";
import { PokemonCardContent } from "./pokemon-card-content";
import { PokemonCardFooter } from "./pokemon-card-footer";
import { useNavigate } from "react-router-dom";
import { POKEMON_URL } from "@/utils/url";

interface Props {
  pokemon: Pick<Pokemon, 'identification' | 'dexNum' | 'name' | 'typing'>
  gen: string;
}

export function PokemonCard({ pokemon, gen }: Props) {
  const navigate = useNavigate();

  return (
    <Card 
      className='
      overflow-hidden
      cursor-pointer
      transition
      duration 200
      hover:shadow-xl
      hover:scale-105
      '
      onClick={() => navigate(`${POKEMON_URL}/${pokemon.identification}`)}
    >
      <PokemonCardHeader typing={pokemon.typing} />
      <PokemonCardContent dexNum={pokemon.dexNum} gen={gen} />
      <PokemonCardFooter pokemon={pokemon} />
    </Card>
  )
}