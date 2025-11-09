import { useEffect, useState } from "react";
import type { Pokemon } from "../../../types/pokemon/pokemon";
import { getPokemonByGen } from "../services/get-pokemon-by-gen";
import { toast } from "sonner";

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

  console.log('pokemon: ', pokemons)

  return (
    <h1>Home</h1>
  );
}
