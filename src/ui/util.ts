import { ElementId, MATERIALS, PPM, addElements, fmtMass } from "../sim/materials";
import { Comp } from "../sim/tiles";

export function elementPercents(comp: Comp): string {
  const m = new Map<ElementId, bigint>();
  let total = 0n;
  for (const [mat, q] of comp) { addElements(m, mat, q); total += BigInt(q); }
  if (total === 0n) return "";
  return [...m.entries()].sort((a, b) => (a[1] < b[1] ? 1 : -1)).slice(0, 5)
    .map(([e, v]) => `${e} ${(Number((v * 1000n) / (total * BigInt(PPM))) / 10).toFixed(1)}%`).join(" · ");
}
export function matElements(mat: string): string {
  const d = MATERIALS[mat];
  if (!d) return "";
  return Object.entries(d.comp).sort((a, b) => (b[1] as number) - (a[1] as number)).slice(0, 4).map(([e, v]) => `${e} ${((v as number) / 10000).toFixed(1)}%`).join(" · ");
}
export const kgText = (mg: number): string => fmtMass(mg);
export const ago = (t: number): string => {
  const s = Math.max(0, Math.round((Date.now() - t) / 1000));
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return `${Math.floor(s / 86400)} d ago`;
};
export function download(name: string, text: string): void {
  const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  const a = document.createElement("a");
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
