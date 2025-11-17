import { CardFooter } from "@/components/ui/card";
import type { Pokemon } from "@/types/pokemon/pokemon";

interface Props {
  pokemon: Pick<Pokemon, 'dexNum' | 'name' | 'typing'>
}

export function PokemonCardFooter({ pokemon }: Props) {
  return (
    <CardFooter className={`
      ${pokemon.typing[0].name} 
      text-[7px]
      text-white
      flex justify-between items-center
      w-full overflow-hidden
      px-1.5 py-1
      rounded-b-xl
    `}>
      <span>#{pokemon.dexNum}</span>
      <span>{pokemon.name.en}</span>
    </CardFooter>
  )
}