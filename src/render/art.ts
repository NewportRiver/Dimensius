// DIM-TES-001 — original pixel art, drawn in code (no image files). 16×16 tiles, 4 variants per floor.
import { Appearance, HAIR_COLOR, OUTFIT, SKIN } from "../sim/character";
import { B, F } from "../sim/tiles";

export const TS = 16;
export const ATLAS_COLS = 32;

function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
type Ctx = CanvasRenderingContext2D;
const px = (c: Ctx, x: number, y: number, col: string, w = 1, h = 1) => { c.fillStyle = col; c.fillRect(x, y, w, h); };

function specks(c: Ctx, ox: number, oy: number, r: () => number, cols: string[], n: number): void {
  for (let i = 0; i < n; i++) px(c, ox + Math.floor(r() * TS), oy + Math.floor(r() * TS), cols[Math.floor(r() * cols.length)]!);
}

function floorTile(c: Ctx, ox: number, oy: number, f: number, v: number): void {
  const r = rng(f * 977 + v * 131 + 7);
  const fill = (col: string) => px(c, ox, oy, col, TS, TS);
  switch (f) {
    case F.GRASS: {
      fill("#4d9a3a");
      specks(c, ox, oy, r, ["#5cae46", "#5cae46", "#3f8630", "#68ba50"], 26);
      for (let i = 0; i < 4; i++) { const x = ox + 1 + Math.floor(r() * 13), y = oy + 2 + Math.floor(r() * 12); px(c, x, y, "#2f6f27"); px(c, x, y - 1, "#3f8630"); }
      if (v >= 2) { const x = ox + 3 + Math.floor(r() * 9), y = oy + 3 + Math.floor(r() * 9); px(c, x, y, v === 2 ? "#f0dc58" : "#f08a8a"); px(c, x + 1, y, "#fff6c8"); }
      break;
    }
    case F.SAND: fill("#dcc98a"); specks(c, ox, oy, r, ["#cdb978", "#ebdba0", "#c4ae6c"], 22); if (v === 3) { px(c, ox + 5, oy + 9, "#a89a7a", 2, 1); } break;
    case F.CLAY: fill("#b5714f"); specks(c, ox, oy, r, ["#9c5e40", "#c78a68", "#a8664a"], 26); for (let i = 0; i < 2; i++) px(c, ox + 2 + Math.floor(r() * 10), oy + 3 + Math.floor(r() * 10), "#8a5036", 3, 1); break;
    case F.WATER: {
      fill("#2d6cb6");
      specks(c, ox, oy, r, ["#2862a8", "#3478c4"], 14);
      const y1 = 3 + Math.floor(r() * 4), y2 = 9 + Math.floor(r() * 4);
      px(c, ox + 2 + v, oy + y1, "#6aa8ea", 4, 1); px(c, ox + 9 - v, oy + y2, "#6aa8ea", 5, 1);
      px(c, ox + 3, oy + y2 + 1, "#2862a8", 3, 1);
      break;
    }
    case F.ROCK: fill("#585a66"); specks(c, ox, oy, r, ["#4a4c57", "#666875", "#3f414b"], 24); break;
    case F.DUG: fill("#6a4a2e"); specks(c, ox, oy, r, ["#54381f", "#7d5a3a", "#5e4128"], 30); for (let i = 0; i < 3; i++) px(c, ox + 1 + Math.floor(r() * 12), oy + 2 + Math.floor(r() * 12), "#3f2a16", 2, 1); break;
    case F.LAKEBED: fill("#4c4b3a"); specks(c, ox, oy, r, ["#3a3a2c", "#5c5b48", "#6a6a52"], 28); px(c, ox + 4, oy + 6, "#7a8a9a", 3, 1); break;
    default: fill("#000");
  }
}

function stoneBase(c: Ctx, ox: number, oy: number, r: () => number): void {
  px(c, ox + 1, oy + 1, "#8f919b", 14, 14);
  px(c, ox + 1, oy + 1, "#b3b5bf", 14, 1); px(c, ox + 1, oy + 1, "#b3b5bf", 1, 14);
  px(c, ox + 1, oy + 14, "#5d5f6a", 14, 1); px(c, ox + 14, oy + 1, "#5d5f6a", 1, 14);
  px(c, ox, oy + 2, "#3f414b", 1, 13); px(c, ox + 15, oy + 2, "#3f414b", 1, 13); px(c, ox + 2, oy, "#3f414b", 13, 1); px(c, ox + 2, oy + 15, "#3f414b", 13, 1);
  specks(c, ox + 2, oy + 2, r, ["#7b7d88", "#a2a4ae", "#6c6e79"], 18);
}

function blockTile(c: Ctx, ox: number, oy: number, b: number): void {
  const r = rng(b * 4099 + 3);
  switch (b) {
    case B.TREE: {
      px(c, ox + 7, oy + 11, "#5a3a1e", 2, 4); px(c, ox + 6, oy + 14, "#46301a", 4, 1);
      const rows: [number, number, number][] = [[1, 5, 6], [2, 3, 10], [3, 2, 12], [4, 1, 14], [5, 1, 14], [6, 1, 14], [7, 1, 14], [8, 2, 12], [9, 3, 10], [10, 5, 6]];
      for (const [y, x0, w] of rows) px(c, ox + x0, oy + y, "#2c6a28", w, 1);
      for (const [y, x0, w] of rows) { if (w > 4) { px(c, ox + x0 + 1, oy + y, "#3d8c36", Math.max(1, w - 4), 1); } }
      px(c, ox + 4, oy + 3, "#5cb04c", 3, 1); px(c, ox + 3, oy + 4, "#5cb04c", 2, 2); px(c, ox + 9, oy + 5, "#52a244", 2, 1);
      px(c, ox + 9, oy + 8, "#1f5220", 4, 1); px(c, ox + 5, oy + 9, "#1f5220", 5, 1); px(c, ox + 11, oy + 6, "#1f5220", 2, 2);
      specks(c, ox + 2, oy + 3, r, ["#6bc058", "#2c6a28"], 6);
      break;
    }
    case B.STONE: stoneBase(c, ox, oy, r); break;
    case B.IRON: {
      stoneBase(c, ox, oy, r);
      for (let i = 0; i < 5; i++) { const x = ox + 3 + Math.floor(r() * 9), y = oy + 3 + Math.floor(r() * 9); px(c, x, y, "#c4704a", 2, 2); px(c, x, y, "#e09468"); px(c, x + 1, y + 1, "#7a3e28"); }
      break;
    }
    case B.COPPER: {
      stoneBase(c, ox, oy, r);
      for (let i = 0; i < 5; i++) { const x = ox + 3 + Math.floor(r() * 9), y = oy + 3 + Math.floor(r() * 9); px(c, x, y, i % 2 ? "#3fb58a" : "#d98a4a", 2, 2); px(c, x, y, i % 2 ? "#8be0b8" : "#f0b074"); }
      break;
    }
    case B.WOOD_WALL: {
      px(c, ox, oy, "#a8743a", TS, TS);
      for (let y = 0; y < TS; y += 4) { px(c, ox, oy + y + 3, "#6e4620", TS, 1); px(c, ox, oy + y, "#c99a52", TS, 1); }
      px(c, ox + 5, oy, "#6e4620", 1, TS); px(c, ox + 11, oy + 4, "#6e4620", 1, 12);
      px(c, ox + 2, oy + 1, "#3a2410"); px(c, ox + 13, oy + 9, "#3a2410"); px(c, ox + 2, oy + 12, "#3a2410");
      px(c, ox, oy, "#3a2410", TS, 1); px(c, ox, oy + 15, "#3a2410", TS, 1); px(c, ox, oy, "#3a2410", 1, TS); px(c, ox + 15, oy, "#3a2410", 1, TS);
      break;
    }
    case B.PLANK_FLOOR: {
      px(c, ox, oy, "#c99a58", TS, TS);
      for (let x = 0; x < TS; x += 4) { px(c, ox + x + 3, oy, "#8a5e2e", 1, TS); px(c, ox + x, oy, "#dcb272", 1, TS); }
      px(c, ox + 1, oy + 6, "#8a5e2e", 2, 1); px(c, ox + 9, oy + 11, "#8a5e2e", 2, 1); px(c, ox + 5, oy + 2, "#8a5e2e", 2, 1);
      break;
    }
    case B.STONE_WALL: {
      px(c, ox, oy, "#5a5c64", TS, TS);
      const rowsy = [0, 4, 8, 12];
      rowsy.forEach((y, i) => {
        const off = i % 2 ? 4 : 0;
        for (let x = -off; x < TS; x += 8) {
          const x0 = Math.max(0, x), x1 = Math.min(TS, x + 7);
          px(c, ox + x0, oy + y, "#9fa1ab", x1 - x0, 3); px(c, ox + x0, oy + y, "#c0c2cb", x1 - x0, 1); px(c, ox + x0, oy + y + 2, "#7c7e88", x1 - x0, 1);
        }
      });
      break;
    }
    case B.BRICK_WALL: {
      px(c, ox, oy, "#d9c9a8", TS, TS);
      [0, 4, 8, 12].forEach((y, i) => {
        const off = i % 2 ? 4 : 0;
        for (let x = -off; x < TS; x += 8) {
          const x0 = Math.max(0, x), x1 = Math.min(TS, x + 7);
          px(c, ox + x0, oy + y, i % 2 ? "#b04a36" : "#bc5640", x1 - x0, 3); px(c, ox + x0, oy + y, "#d27058", x1 - x0, 1); px(c, ox + x0, oy + y + 2, "#8a3626", x1 - x0, 1);
        }
      });
      break;
    }
    case B.FURNACE: {
      px(c, ox + 1, oy + 3, "#6d6f79", 14, 12);
      px(c, ox + 1, oy + 3, "#9b9da7", 14, 1); px(c, ox + 1, oy + 14, "#464851", 14, 1);
      px(c, ox + 5, oy, "#5a5c66", 6, 4); px(c, ox + 6, oy, "#2a2a30", 4, 2);
      px(c, ox + 4, oy + 7, "#17171b", 8, 6); px(c, ox + 5, oy + 9, "#e8641c", 6, 4); px(c, ox + 6, oy + 8, "#f6a830", 4, 3); px(c, ox + 7, oy + 10, "#ffe27a", 2, 2);
      for (let i = 0; i < 6; i++) px(c, ox + 2 + Math.floor(r() * 12), oy + 4 + Math.floor(r() * 10), "#7f818c");
      break;
    }
    case B.IRON_DOOR: {
      px(c, ox + 2, oy + 1, "#8a5a2b", 12, 14);
      for (let x = 2; x < 14; x += 3) px(c, ox + x, oy + 1, "#6e4620", 1, 14);
      px(c, ox + 2, oy + 4, "#b8c0cc", 12, 2); px(c, ox + 2, oy + 10, "#b8c0cc", 12, 2); px(c, ox + 2, oy + 4, "#e6ebf2", 12, 1);
      px(c, ox + 11, oy + 7, "#e6ebf2", 2, 2);
      px(c, ox + 1, oy, "#3a2410", 14, 1); px(c, ox + 1, oy + 15, "#3a2410", 14, 1); px(c, ox + 1, oy, "#3a2410", 1, 16); px(c, ox + 14, oy, "#3a2410", 1, 16);
      break;
    }
  }
}

export const BLOCK_SLOT: Record<number, number> = { [B.TREE]: 0, [B.STONE]: 1, [B.IRON]: 2, [B.COPPER]: 3, [B.WOOD_WALL]: 4, [B.PLANK_FLOOR]: 5, [B.STONE_WALL]: 6, [B.BRICK_WALL]: 7, [B.FURNACE]: 8, [B.IRON_DOOR]: 9 };

export function buildAtlas(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = ATLAS_COLS * TS; cv.height = 2 * TS;
  const c = cv.getContext("2d")!;
  c.imageSmoothingEnabled = false;
  for (let f = 1; f <= 7; f++) for (let v = 0; v < 4; v++) floorTile(c, ((f - 1) * 4 + v) * TS, 0, f, v);
  for (const [b, slot] of Object.entries(BLOCK_SLOT)) blockTile(c, slot * TS, TS, Number(b));
  return cv;
}

// ---- characters: 4 directions × 3 frames (idle, step A, step B). dir: 0 down, 1 up, 2 left, 3 right
export function drawCharacter(c: Ctx, ox: number, oy: number, dir: number, frame: number, a: Appearance): void {
  const skin = SKIN[a.skin] ?? SKIN[0]!, hair = HAIR_COLOR[a.hairColor] ?? HAIR_COLOR[0]!, outfit = OUTFIT[a.outfit] ?? OUTFIT[0]!;
  const dark = "#1c1410", shade = "#00000033";
  const bob = frame === 0 ? 0 : 1;
  c.fillStyle = "#00000040"; c.fillRect(ox + 4, oy + 14, 8, 2);
  const legA = frame === 1 ? 1 : 0, legB = frame === 2 ? 1 : 0;
  if (dir === 2 || dir === 3) {
    px(c, ox + 6, oy + 11 + legA, "#3a3f55", 2, 3 - legA); px(c, ox + 8, oy + 11 + legB, "#3a3f55", 2, 3 - legB);
    px(c, ox + 5, oy + 6 - bob + 1, outfit, 6, 5); px(c, ox + 5, oy + 10 - bob + 1, shade, 6, 1);
    px(c, ox + (dir === 2 ? 4 : 11), oy + 7 - bob + 1, skin, 1, 3);
  } else {
    px(c, ox + 5, oy + 11 + legA, "#3a3f55", 2, 3 - legA); px(c, ox + 9, oy + 11 + legB, "#3a3f55", 2, 3 - legB);
    px(c, ox + 4, oy + 7 - bob, outfit, 8, 4); px(c, ox + 4, oy + 10 - bob, shade, 8, 1);
    px(c, ox + 3, oy + 7 - bob + (frame === 1 ? 1 : 0), skin, 1, 3); px(c, ox + 12, oy + 7 - bob + (frame === 2 ? 1 : 0), skin, 1, 3);
  }
  const hy = oy + 1 - bob + 1;
  px(c, ox + 5, hy + 1, skin, 6, 5);
  if (dir === 0) { px(c, ox + 6, hy + 3, dark); px(c, ox + 9, hy + 3, dark); }
  if (dir === 2) px(c, ox + 6, hy + 3, dark);
  if (dir === 3) px(c, ox + 9, hy + 3, dark);
  const st = a.hair;
  if (st === 3) return;
  if (st === 2) { px(c, ox + 4, hy, outfit, 8, 2); px(c, ox + (dir === 2 ? 3 : dir === 3 ? 8 : 4), hy + 1, outfit, dir === 0 || dir === 1 ? 8 : 5, 1); return; }
  px(c, ox + 5, hy, hair, 6, 2);
  if (dir === 1) px(c, ox + 5, hy, hair, 6, 5);
  if (dir === 2) px(c, ox + 8, hy, hair, 3, 4);
  if (dir === 3) px(c, ox + 5, hy, hair, 3, 4);
  if (dir === 0) { px(c, ox + 4, hy + 1, hair, 1, 2); px(c, ox + 11, hy + 1, hair, 1, 2); }
  if (st === 1) { if (dir === 0 || dir === 1) { px(c, ox + 4, hy, hair, 1, 6); px(c, ox + 11, hy, hair, 1, 6); } if (dir === 1) px(c, ox + 4, hy, hair, 8, 7); else if (dir === 2) px(c, ox + 8, hy, hair, 3, 7); else px(c, ox + 5, hy, hair, 3, 7); }
}

export function buildCharacterSheet(a: Appearance): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 12 * TS; cv.height = TS;
  const c = cv.getContext("2d")!;
  for (let d = 0; d < 4; d++) for (let f = 0; f < 3; f++) drawCharacter(c, (d * 3 + f) * TS, 0, d, f, a);
  return cv;
}
