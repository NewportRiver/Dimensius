// DIM-TES-001 — presentation only. Draws whatever the simulation says; never decides anything.
// Terrain is drawn one canvas per chunk (never one object per tile).
import Phaser from "phaser";
import { Input } from "../app/input";
import { Session } from "../app/session";
import { moveSpeed, reachTiles } from "../sim/character";
import { CHUNK, chunkKey } from "../sim/worldgen";
import { World } from "../sim/world";
import { ATLAS_COLS, BLOCK_SLOT, TS, buildAtlas, buildCharacterSheet } from "./art";

interface ChunkView { img: Phaser.GameObjects.Image; canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; tex: Phaser.Textures.CanvasTexture | Phaser.Textures.Texture; key: string; cx: number; cy: number }

export const deps: { session: Session; input: Input; screenOpen?: boolean } = {} as { session: Session; input: Input; screenOpen?: boolean };
const CPX = CHUNK * TS;

export class GameScene extends Phaser.Scene {
  private atlas!: HTMLCanvasElement;
  private views = new Map<string, ChunkView>();
  private player: Phaser.GameObjects.Sprite | null = null;
  private sel!: Phaser.GameObjects.Graphics;
  private sheetN = 0;
  private walk = 0;
  private playerTex = "";
  private lastHud = 0;
  private w: World | null = null;
  private demo: World | null = null;
  private demoT = 0;
  stats = { fps: 0, views: 0, zoom: 0 };

  constructor() { super("game"); }

  create(): void {
    const { session } = deps;
    this.atlas = buildAtlas();
    this.sel = this.add.graphics().setDepth(20);
    this.cameras.main.setBackgroundColor("#0a1330");
    this.cameras.main.roundPixels = true;
    this.scale.on("resize", () => this.applyZoom());
    this.applyZoom();
    session.on("world", () => this.resetWorld());
    this.input.on("pointerdown", (p: Phaser.Input.Pointer) => {
      if (this.demo || !session.world || session.paused) return;
      const wp = this.cameras.main.getWorldPoint(p.x, p.y);
      session.select(Math.floor(wp.x / TS), Math.floor(wp.y / TS));
    });
    if (session.world) this.resetWorld(); else this.startDemo();
  }

  private applyZoom(): void {
    const w = this.scale.width, h = this.scale.height;
    if (w < 2 || h < 2) return;
    const z = Math.max(2, Math.min(6, Math.floor(Math.min(w, h) / 190)));
    this.cameras.main.setZoom(z);
    this.stats.zoom = z;
  }

  /** A quiet world behind the title screen: the camera drifts over generated land. */
  private startDemo(): void {
    this.demo = World.create({ worldId: "wld_title", seed: "Iron-Vale-100" });
    this.w = this.demo;
    this.demoT = 0;
    this.cameras.main.stopFollow();
    this.updateChunks(true);
  }

  private resetWorld(): void {
    const { session } = deps;
    this.demo = null;
    this.w = session.world;
    for (const v of this.views.values()) this.dropView(v);
    this.views.clear();
    this.player?.destroy();
    const sheet = buildCharacterSheet(session.me.appearance);
    this.playerTex = "pl" + ++this.sheetN;
    const tex = this.textures.addCanvas(this.playerTex, sheet)!;
    tex.setFilter(Phaser.Textures.FilterMode.NEAREST);
    for (let i = 0; i < 12; i++) tex.add(i, 0, i * TS, 0, TS, TS);
    const c = session.pos;
    this.player = this.add.sprite(c.x * TS, c.y * TS, this.playerTex, 0).setOrigin(0.5, 0.88).setDepth(10);
    this.cameras.main.startFollow(this.player, true, 0.18, 0.18);
    this.cameras.main.centerOn(c.x * TS, c.y * TS);
    session.world.on((e) => {
      if (e.type !== "tile") return;
      const v = this.views.get(chunkKey(e.cx, e.cy));
      if (v) { this.drawTile(v, e.idx); this.refresh(v); }
    });
    this.updateChunks(true);
  }

  private dropView(v: ChunkView): void {
    v.img.destroy();
    this.textures.remove(v.key);
  }

  private drawTile(v: ChunkView, idx: number): void {
    const w = this.w!;
    const ch = w.chunk(v.cx, v.cy);
    const i = idx % CHUNK, j = Math.floor(idx / CHUNK);
    const f = ch.floor[idx]!, b = ch.block[idx]!;
    const variant = ((v.cx * CHUNK + i) * 7 + (v.cy * CHUNK + j) * 13 + ((v.cx * CHUNK + i) >> 2) * 3) & 3;
    const ctx = v.ctx;
    ctx.clearRect(i * TS, j * TS, TS, TS);
    ctx.drawImage(this.atlas, ((f - 1) * 4 + variant) * TS, 0, TS, TS, i * TS, j * TS, TS, TS);
    if (b) ctx.drawImage(this.atlas, (BLOCK_SLOT[b] ?? 0) * TS, TS, TS, TS, i * TS, j * TS, TS, TS);
  }
  private refresh(v: ChunkView): void {
    (v.tex as Phaser.Textures.CanvasTexture).refresh?.();
  }

  private makeView(cx: number, cy: number): void {
    const key = chunkKey(cx, cy);
    const canvas = document.createElement("canvas");
    canvas.width = CPX; canvas.height = CPX;
    const ctx = canvas.getContext("2d")!;
    ctx.imageSmoothingEnabled = false;
    const tkey = "ch" + key;
    const tex = this.textures.addCanvas(tkey, canvas)!;
    tex.setFilter(Phaser.Textures.FilterMode.NEAREST);
    const img = this.add.image(cx * CPX, cy * CPX, tkey).setOrigin(0, 0).setDepth(0);
    const v: ChunkView = { img, canvas, ctx, tex, key: tkey, cx, cy };
    this.views.set(key, v);
    for (let idx = 0; idx < CHUNK * CHUNK; idx++) this.drawTile(v, idx);
    this.refresh(v);
  }

  private updateChunks(initial = false): void {
    const cam = this.cameras.main, w = this.w;
    if (!w) return;
    const z = cam.zoom;
    const hw = cam.width / z / 2, hh = cam.height / z / 2;
    const cxm = cam.scrollX + cam.width / 2, cym = cam.scrollY + cam.height / 2;
    const x0 = Math.floor((cxm - hw) / CPX) - 1, x1 = Math.floor((cxm + hw) / CPX) + 1;
    const y0 = Math.floor((cym - hh) / CPX) - 1, y1 = Math.floor((cym + hh) / CPX) + 1;
    let budget = initial ? 400 : 3;
    for (let cy = y0; cy <= y1 && budget > 0; cy++) for (let cx = x0; cx <= x1 && budget > 0; cx++) {
      if (!this.views.has(chunkKey(cx, cy))) { this.makeView(cx, cy); budget--; }
    }
    for (const [k, v] of this.views) {
      if (v.cx < x0 - 2 || v.cx > x1 + 2 || v.cy < y0 - 2 || v.cy > y1 + 2) { this.dropView(v); this.views.delete(k); w.unloadChunk(k); }
    }
  }

  private blocked(x: number, y: number): boolean { return this.w!.isSolid(x, y); }
  private canStand(x: number, y: number): boolean {
    const r = 0.28;
    return !(this.blocked(x - r, y - r) || this.blocked(x + r, y - r) || this.blocked(x - r, y + r) || this.blocked(x + r, y + r));
  }

  override update(_t: number, delta: number): void {
    const { session, input } = deps;
    // while a menu/form screen is up, the canvas must not touch pointer/focus handling (keeps text fields and scrolling working)
    const wantInput = !deps.screenOpen;
    if (this.input.enabled !== wantInput) this.input.enabled = wantInput;
    const dt = Math.min(delta / 1000, 0.05);
    if (this.demo) {
      this.demoT += dt;
      const cam = this.cameras.main;
      cam.centerOn(Math.round((-30 + this.demoT * 5) * TS), Math.round((Math.sin(this.demoT * 0.12) * 22) * TS));
      this.updateChunks();
      this.sel.clear();
      this.stats.views = this.views.size;
      this.stats.fps = this.game.loop.actualFps;
      return;
    }
    if (!session.world || !this.player) return;
    const c = session.pos;
    const m = session.paused ? { x: 0, y: 0 } : input.move();
    const moving = m.x !== 0 || m.y !== 0;
    if (moving) {
      const sp = moveSpeed(session.me.attrs) * dt;
      const nx = c.x + m.x * sp, ny = c.y + m.y * sp;
      if (this.canStand(nx, c.y)) c.x = nx;
      if (this.canStand(c.x, ny)) c.y = ny;
      const f = Math.abs(m.x) > Math.abs(m.y) ? (m.x < 0 ? 2 : 3) : (m.y < 0 ? 1 : 0);
      session.world.characters.get(session.charId)!.facing = f as 0 | 1 | 2 | 3;
      this.walk += dt * 9;
    } else this.walk = 0;
    const face = session.world.characters.get(session.charId)!.facing;
    const frame = moving ? 1 + (Math.floor(this.walk) % 2) : 0;
    this.player.setFrame(face * 3 + frame);
    this.player.setPosition(Math.round(c.x * TS), Math.round(c.y * TS));
    this.updateChunks();
    this.drawSelection();
    this.stats.views = this.views.size;
    this.stats.fps = this.game.loop.actualFps;
    const now = performance.now();
    if (now - this.lastHud > 150) { this.lastHud = now; session.emit("hud"); }
  }

  private drawSelection(): void {
    const { session } = deps, g = this.sel;
    g.clear();
    const s = session.selected;
    const c = session.pos;
    const p = session.me;
    if (s) {
      const reach = Math.hypot(s.x + 0.5 - c.x, s.y + 0.5 - c.y) <= reachTiles(p.attrs);
      const col = reach ? 0xf2c14e : 0xd9534f;
      const pulse = 0.65 + 0.35 * Math.sin(this.time.now / 160);
      g.lineStyle(1, col, pulse).strokeRect(s.x * TS + 0.5, s.y * TS + 0.5, TS - 1, TS - 1);
      g.lineStyle(1, 0x000000, 0.5).strokeRect(s.x * TS - 0.5, s.y * TS - 0.5, TS + 1, TS + 1);
    }
  }
}
