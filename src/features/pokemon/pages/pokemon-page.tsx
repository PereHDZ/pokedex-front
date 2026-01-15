import { Card } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPokemon } from "../services/get-pokemon";
import type { Pokemon } from "@/types/pokemon/pokemon";
import { toast } from "sonner";
import { PokemonPageHeader } from "../components/header/pokemon-page-header";
import { Button } from "@/components/ui/button";
import { HOME_URL } from "@/utils/url";
import { Home } from "lucide-react";
import { PageContent } from "../components/page-content/page-content";

export function PokemonPage() {
  const navigate = useNavigate();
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


  if (!pokemon) return;

  console.log('pokemon: ', pokemon);

  return (
    <div className="flex flex-col gap-4">
      <Button variant='outline' className="border-0 shadow-0 w-auto self-start" onClick={() => navigate(`${HOME_URL}`)}>
        <Home />
      </Button>
      <Card>
        <PokemonPageHeader 
          dexNum={pokemon.dexNum}
          name={pokemon.name.en}
          typeName={pokemon.typing[0].name}
          typeName2={pokemon.typing[1]?.name ?? null}
          loading={loading}
          setLoading={setLoading}
        />
      </Card>
      <PageContent 
        dexNum={pokemon.dexNum}
        name={pokemon.name.en}
        identification={pokemon.identification}
        gen={pokemon.gen}
        typing={pokemon.typing}    
      /> 
    </div>
  )
}