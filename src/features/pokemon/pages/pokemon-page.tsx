import { useParams } from "react-router-dom";

export function PokemonPage() {
  const { pokemonName } = useParams();

  return (
    <span>{pokemonName}</span>
  )
}