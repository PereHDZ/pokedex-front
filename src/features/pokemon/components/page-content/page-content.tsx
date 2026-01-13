import { Card } from "@/components/ui/card";

interface Props {
  dexNum: string,
  name: string,
  gen: string,
  identification: string;
}

export function PageContent({ dexNum, name, gen, identification }: Props) {
  const src = `../../../../../public/pokemon-art/gen-${gen}/${identification}.png`;
  console.log('src: ', src)
  return (
    <Card>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-x-10 p-4">
        <div className="flex items-center justify-center border rounded-md">
          <img src={src} className="w-full h-auto p-2"></img>
        </div>
        <div className="md:col-span-1 lg:col-span-1 flex">
          <h2 className="text-xl font-bold">#{dexNum} {name}</h2>
        </div>
      </div>
    </Card>
  )
}