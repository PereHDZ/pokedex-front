import { Card } from "@/components/ui/card";
import type { Pokemon } from "@/types/pokemon/pokemon";
import { PokemonCardHeader } from "./pokemon-card-header";
import { PokemonCardContent } from "./pokemon-card-content";
import { PokemonCardFooter } from "./pokemon-card-footer";

interface Props {
  pokemon: Pick<Pokemon, 'dexNum' | 'name' | 'typing'>
  gen: string;
}

export function PokemonCard({ pokemon, gen }: Props) {
  console.log('pokemon: ', pokemon)
  return (
    <Card className='overflow-hidden'>
      <PokemonCardHeader typing={pokemon.typing} />
      <PokemonCardContent dexNum={pokemon.dexNum} gen={gen} />
      <PokemonCardFooter pokemon={pokemon} />
    </Card>
  )
}