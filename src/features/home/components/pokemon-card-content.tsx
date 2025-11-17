interface Props {
  dexNum: string;
  gen: string;
}

export function PokemonCardContent({ dexNum, gen }: Props) {
  return (
  <img 
    src={`../../../../public/pokemon-icons/gen-${gen}/${dexNum}.png`}
    className="h-15 w-15 mx-auto"
  />
  )
}