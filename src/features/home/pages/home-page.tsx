import { useEffect, useState } from "react";
import type { Pokemon } from "../../../types/pokemon/pokemon";
import { getPokemonByGen } from "../services/get-pokemon-by-gen";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GEN_DATA } from "../utils/constants";
import { GenTab } from "../components/gen-tab";
import { Button } from "@/components/ui/button";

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
    <div 
      className="flex flex-col gap-4 w-full mb-4
      sm:flex-row sm:items-center"
    >
      <TabsList 
        className='
        grid grid-cols-4 gap-1 
        w-full
        sm:grid-cols-9 sm:flex-1
        '
      >
        {Object.entries(GEN_DATA).map(([key, value]) => (
          <TabsTrigger key={key} value={value.value}>
            {`Gen ${key}`}
          </TabsTrigger>
        ))}
      </TabsList>

      <Button variant='outline' className="w-full sm:w-auto mt-6 sm:mt-0 sm:ml-4">
        Manage Teams
      </Button>
    </div>

      {Object.entries(GEN_DATA).map(([key, value]) => (
        <TabsContent value={value.value} >
          <GenTab gen={value.value} pokemons={pokemons} key={key}/>
        </TabsContent>
      ))}
    </Tabs>
  );
}
