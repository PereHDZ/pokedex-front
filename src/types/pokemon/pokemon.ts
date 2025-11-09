export type Pokemon = {
  _id: string;
  id: string;
  dexNum: number;
  name: { en: string, es?: string },
  typing: [ { _id: string, name: string } ];
  gen: string;
}