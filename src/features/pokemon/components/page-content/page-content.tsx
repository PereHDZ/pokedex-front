import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getTypeColor } from "@/utils/type-colors";

interface Props {
  dexNum: string,
  name: string,
  gen: string,
  identification: string;
  typing: Array<{
    _id: string;
    name: string;
    resistances?: Array<string>;
    weaknesses?: Array<string>;
    immunities?: Array<string>;
  }>;
}

export function PageContent({ dexNum, name, gen, identification, typing }: Props) {
  const src = `../../../../../public/pokemon-art/gen-${gen}/${identification}.png`;
  
  return (
    <Card>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-x-10 p-4">
        <div className="flex items-center justify-center border rounded-md">
          <img src={src} className="w-full h-auto p-2"></img>
        </div>
        <div className="md:col-span-1 lg:col-span-1 flex flex-col gap-2 items-start">
          <h2 className="text-xl font-bold">#{dexNum} {name}</h2>
          <div className="gap-2 flex flex-wrap justify-center">
            {typing.map((type) => (
              <Badge 
                key={type._id} 
                className="ml-2 w-18 m-0 justify-center items-center"
                style={{ backgroundColor: getTypeColor(type.name), color: "white" }}
              >
                {type.name.charAt(0).toUpperCase() + type.name.slice(1)}
              </Badge>
            ))}
          </div>
        </div>
      </div>  
    </Card> 
  )
}