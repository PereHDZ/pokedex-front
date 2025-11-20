export type Pokemon = {
  _id: string;
  identification: string;
  dexNum: string;
  name: { en: string, es?: string },
  formName?: { en: string, es?: string },
  typing: [ { _id: string, name: string } ];
  gen: string;
  baseForm: boolean;
}