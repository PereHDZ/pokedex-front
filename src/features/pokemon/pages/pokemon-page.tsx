import { Card, CardHeader } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPokemon } from "../services/get-pokemon";
import type { Pokemon } from "@/types/pokemon/pokemon";
import { toast } from "sonner";

export function PokemonPage() {
  const { pokemonIdentification } = useParams();
  const [pokemon, setPokemon] = useState<Pokemon | null>();
  const [loading, setLoading] = useState(false);

  const fetchPokemon = async () => {
    if (!pokemonIdentification) return;
    try {
      setLoading(true);
      const data = await getPokemon(pokemonIdentification);
      setPokemon(data);
    } catch {
      toast.error('Error fetching Pokémon');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPokemon()
  }, [pokemonIdentification])

  console.log('pokemonIdentification', pokemonIdentification)
  console.log('pokemon: ', pokemon);

  return (
    <>
      {pokemon && (
        <Card>
          <CardHeader>

          </CardHeader>
        </Card>
      )}
    </>
  )
}