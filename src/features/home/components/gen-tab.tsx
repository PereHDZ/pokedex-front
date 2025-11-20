import { PokeballIcon } from '@/components/icons/pokeball-icon';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Pokemon } from '@/types/pokemon/pokemon';
import { PokemonCard } from './pokemon-card';
import { GEN_DATA } from '../utils/constants';

interface Props {
  gen: string;
  pokemons: Pick<Pokemon, 'dexNum' | 'name' | 'typing'>[] | undefined;
}

export function GenTab({ gen, pokemons }: Props) {
  const genInfo = Object.values(GEN_DATA).find(g => g.value === gen)!;

  return (
    <Card>
      <CardHeader className=''>
        <CardTitle className={`flex items-center gap-3 ${genInfo.color} p-1 border rounded-md`}>
          <PokeballIcon />
          {`Generation ${gen.toUpperCase()}`}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className='grid grid-cols-3 sm:grid-cols-3 md:grid-cols-7 lg:grid-cols-9 xl:grid-cols-15 gap-3'>
          {pokemons?.map((pokemon) => (
            <PokemonCard 
              key={pokemon.dexNum} 
              pokemon={pokemon} 
              gen={gen}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}