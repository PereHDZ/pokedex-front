import { Card } from "@/components/ui/card";
import type { Pokemon } from "@/types/pokemon/pokemon";
import { PokemonCardHeader } from "./pokemon-card-header";

interface Props {
  pokemon: Pick<Pokemon, 'dexNum' | 'name' | 'typing'>
}

export function PokemonCard({ pokemon }: Props) {
  return (
    <Card>
      <PokemonCardHeader typing={pokemon.typing} />
      {pokemon.name.en}
    </Card>
  )
}