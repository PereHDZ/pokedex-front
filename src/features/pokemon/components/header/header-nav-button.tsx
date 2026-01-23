import { Button } from "@/components/ui/button";
import { POKEMON_URL } from "@/utils/url";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Props {
  prev: boolean,
  name: string,
  gen: string,
  dexNum: string,
  loading: boolean,
}

export function HeaderNavButton({ 
  prev, 
  name, 
  gen, 
  dexNum, 
  loading 
}: Props) {
  const navigate = useNavigate();

  return (
    <div>
      {name && (
        <div className="flex flex-col md:flex-row items-center">
          {prev ? (
            <>
              <Button
                disabled={loading}
                onClick={() => navigate(`${POKEMON_URL}/${name}`)}
                className='bg-transparent border-none text-black shadow-none hover:bg-gray-100 hover:cursor-pointer m-2'
              >
                <ArrowLeft />
              </Button>
              <Button 
                disabled={loading}
                onClick={() => navigate(`${POKEMON_URL}/${name}`)}
                className='flex flex-col md:flex-row bg-transparent px-0 border-none text-black shadow-none hover:bg-white hover:cursor-pointer h-auto'
              >
                <img 
                  src={`../../../../public/pokemon-icons/gen-${gen}/${dexNum}.png`} 
                  className='h-10'  
                />
                <div className="flex flex-col">
                  <span>{name}</span>
                  <span className="text-xs">#{dexNum}</span>
                </div>
              </Button>            
            </>
          ) : (
            <>
              <Button 
                disabled={loading}
                onClick={() => navigate(`${POKEMON_URL}/${name}`)}
                className='flex flex-col md:flex-row bg-transparent px-0 border-none text-black shadow-none hover:bg-white hover:cursor-pointer h-auto'
              >
                <div className="flex flex-col">
                  <span>{name}</span>
                  <span className="text-xs">#{dexNum}</span>
                </div>
                <img 
                  src={`../../../../public/pokemon-icons/gen-${gen}/${dexNum}.png`} 
                  className='h-10'  
                />
              </Button> 
              <Button
                disabled={loading}
                onClick={() => navigate(`${POKEMON_URL}/${name}`)}
                className='bg-transparent border-none text-black shadow-none hover:bg-gray-100 hover:cursor-pointer m-2'
              >
                <ArrowRight />
              </Button>
            </>
          )}
        </div>
      )}
    </div>
  )
}