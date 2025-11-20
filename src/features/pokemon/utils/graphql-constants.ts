export const POKEMON_FIELDS = `
  _id
  identification
  dexNum
  name {
    en
    es
  }
  formName {
    en
    es
  }
  typing {
    _id
    name
    weaknesses 
    resistances 
    immunities 
  }
  gen
  baseForm
`