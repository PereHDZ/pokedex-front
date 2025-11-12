import { CardHeader } from "@/components/ui/card";
import type { Pokemontype } from "@/types/pokemon-type/pokemon-type";

interface Props {
  typing: Pokemontype[];
}

export function PokemonCardHeader({ typing }: Props) {
  console.log('typing: ', typing)
  return (
    <CardHeader className='flex flex-row items-center gap-0 p-2 space-y-0'>
      {typing.map((type) => (
        <div className={`icon ${type.name} w-4 h-4 m-0`}>
          <img 
            src={`../../../../public/pokemon-type-svg-icons-1.0.0/icons/${type.name}.svg`} 
            alt={type.name} 
            key={type.name} 
            className='w-4 h-4'/>
        </div>
      ))}
    </CardHeader>
  )
}