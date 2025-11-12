import { useEffect, useState } from "react";
import type { Pokemon } from "../../../types/pokemon/pokemon";
import { getPokemonByGen } from "../services/get-pokemon-by-gen";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GENS } from "../utils/constants";
import { GenTab } from "../components/gen-tab";

export function HomePage() {
  const [pokemons, setPokemons] = useState<Pick<Pokemon, 'dexNum' | 'name' | 'typing'>[] | undefined >([]);
  const [gen, setGen] = useState('i')
  const [loading, setLoading] = useState(false);

  const fetchPokemonByGen = async (gen: string) => {
    setLoading(true);
    try {
      const data = await getPokemonByGen(gen);
      setPokemons(data)
    } catch {
      toast.error(`An error occurred fetching gen ${gen.toUpperCase()} pókemon`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPokemonByGen(gen)
  }, [gen])

  return (
    <Tabs
      value={gen}
      onValueChange={(v) => {if (!loading) setGen(v)}}
      className='w-full'
    >
      <TabsList className='grid w-full grid-cols-9'>
        {Object.entries(GENS).map(([key, value]) => (
          <TabsTrigger
            key={key}
            value={value}
            >
              {`Gen ${key}`}
          </TabsTrigger>
        ))}
      </TabsList>

      {Object.entries(GENS).map(([key, value]) => (
        <TabsContent value={value} >
          <GenTab gen={gen} pokemons={pokemons} key={key}/>
        </TabsContent>
      ))}
    </Tabs>
  );
}
