import { Card } from "@/components/ui/card";
import type { Pokemon } from "@/types/pokemon/pokemon";
import { PokemonCardHeader } from "./pokemon-card-header";
import { PokemonCardContent } from "./pokemon-card-content";

interface Props {
  pokemon: Pick<Pokemon, 'dexNum' | 'name' | 'typing'>
  gen: string;
}

export function PokemonCard({ pokemon, gen }: Props) {
  console.log('pokemon: ', pokemon)
  return (
    <Card>
      <PokemonCardHeader typing={pokemon.typing} />
      <PokemonCardContent dexNum={pokemon.dexNum} gen={gen} />
    </Card>
  )
}