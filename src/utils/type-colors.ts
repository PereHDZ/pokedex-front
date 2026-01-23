export const TypeColors: Record<string, string> = {
  bug: "var(--bug)",
  dark: "var(--dark)",
  dragon: "var(--dragon)",
  electric: "var(--electric)",
  fire: "var(--fire)",
  fairy: "var(--fairy)",
  fighting: "var(--fighting)",
  flying: "var(--flying)",
  ghost: "var(--ghost)",
  grass: "var(--grass)",
  ground: "var(--ground)",
  ice: "var(--ice)",
  normal: "var(--normal)",
  poison: "var(--poison)",
  psychic: "var(--psychic)",
  rock: "var(--rock)",
  steel: "var(--steel)",
  water: "var(--water)"
};

export const getTypeColor = (typeName: string, light = false): string => {
  const key = typeName.toLowerCase();
  if (light) {
    return `var(--${key}-light)` in TypeColors ? `var(--${key}-light)` : 'gray';
  }
  return key in TypeColors ? TypeColors[key] : 'gray';
}