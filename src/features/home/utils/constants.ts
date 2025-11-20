export const GEN_DATA = {
  I: { value: "i",   color: "bg-red-300" },
  II: { value: "ii",  color: "bg-amber-200" },
  III: { value: "iii", color: "bg-emerald-300" },
  IV: { value: "iv",  color: "bg-blue-300" },
  V: { value: "v",   color: "bg-slate-300" },
  VI: { value: "vi",  color: "bg-pink-200" },
  VII: { value: "vii", color: "bg-orange-300" },
  VIII: {value: "viii",color: "bg-purple-300" },
  IX: { value: "ix",  color: "bg-red-700" },
} as const;

export type GenKey = keyof typeof GEN_DATA;
export type GenValue = typeof GEN_DATA[GenKey]["value"];