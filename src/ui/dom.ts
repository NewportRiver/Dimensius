export type Kid = Node | string | null | false | undefined;
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props?: Record<string, unknown> | null, ...kids: Kid[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (props) {
    for (const [k, v] of Object.entries(props)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") e.className = String(v);
      else if (k === "text") e.textContent = String(v);
      else if (k === "style" && typeof v === "object") Object.assign(e.style, v);
      else if (k.startsWith("on") && typeof v === "function") e.addEventListener(k.slice(2), v as EventListener);
      else e.setAttribute(k, v === true ? "" : String(v));
    }
  }
  for (const c of kids) if (c !== null && c !== undefined && c !== false) e.append(c as Node | string);
  return e;
}
export const clear = (e: Element): void => { while (e.firstChild) e.removeChild(e.firstChild); };
export const $ = (id: string): HTMLElement => document.getElementById(id)!;
