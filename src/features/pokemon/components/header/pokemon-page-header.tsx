import type { Pokemon } from "@/types/pokemon/pokemon";
import React, { useEffect, useState } from "react";
import { getPokemonByDexNum } from "../../services/get-pokemon-by-dex-num";
import { toast } from "sonner";
import { HeaderNavButton } from "./header-nav-button";

interface Props {
  dexNum: string;
  name: string;
  typeName: string;
  typeName2?: string;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

export function PokemonPageHeader({ 
  dexNum, 
  name, 
  typeName,
  typeName2,
  loading, 
  setLoading 
}: Props) {
  const num = parseInt(dexNum);
  const prevNum = num > 1 ? num - 1 : undefined;
  const nextNum = num < 1025 ? num + 1 : undefined;

  const [prevPokemon, setPrevPokemon] = useState<Pick<Pokemon, 'identification' | 'name' | 'dexNum' | 'gen'> | null>(null);
  const [nextPokemon, setNextPokemon] = useState<Pick<Pokemon, 'identification' | 'name' | 'dexNum' | 'gen'> | null>(null);

  const fetchNextAndPrev = async () => {
    try {
      setLoading(true);
      if (prevNum) {
        const prevData = await getPokemonByDexNum(prevNum.toString().padStart(4, '0'));
        setPrevPokemon(prevData);
      }
      if (nextNum) {
        const nextData = await getPokemonByDexNum(nextNum.toString().padStart(4, '0'));
        setNextPokemon(nextData);
      }
    } catch {
      toast.error('An Error occurred fetching the previous and next pokémon')
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!prevNum) setPrevPokemon(null);
    if (!nextNum) setNextPokemon(null);
    fetchNextAndPrev()
  }, [dexNum])

  return (
    <header className='flex items-center grid grid-cols-3'>
      <div>
        {prevPokemon && (
          <HeaderNavButton 
            prev 
            name={prevPokemon?.name.en} 
            gen={prevPokemon?.gen} 
            dexNum={prevPokemon?.dexNum}
            loading={loading}
          />
        )}
      </div>
      <div className="flex flex-col border-r p-2 border-l">
        <div className={`bg-red-100 w-full rounded-md ${typeName}-light border-2 border-${typeName2 ?? typeName} `}>
          <h1>{name}</h1>
          <span className="text-sm bg-white px-2 rounded-sm text-gray-500">#{dexNum}</span>
        </div>
      </div>
      <div className="flex flex-row justify-center md:justify-end">
        {nextPokemon && (
        <HeaderNavButton 
          prev={false}
          name={nextPokemon?.name.en} 
          gen={nextPokemon?.gen} 
          dexNum={nextPokemon?.dexNum}
          loading={loading}
        />
        )}
      </div>
    </header>
  )

}