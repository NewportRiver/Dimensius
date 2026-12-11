// The running game session: one world, one citizen, saving. Glue between the simulation, storage and the screens.
import { CharacterProfile, randomId } from "../sim/character";
import { ActionResult, World } from "../sim/world";
import { SaveManager, SaveResult, deviceTag } from "../persist/save";
import { Platform } from "./platform";

export type SessionEvent = "change" | "hud" | "toast" | "world" | "save" | "conflict" | "selected";
export interface Toast { id: number; text: string; bad: boolean; at: number }
export interface Conflict { cloudRev: number; localRev: number; cloudSavedAt: number; cloudDev: string }

export class Session {
  world!: World;
  charId = "";
  slot = 0;
  sm!: SaveManager;
  selected: { x: number; y: number } | null = null;
  toasts: Toast[] = [];
  paused = false;
  dirty = false;
  saving = false;
  saveStatus = "not saved yet";
  lastSaveAt = 0;
  saveCount = 0;
  conflict: Conflict | null = null;
  lastSavedPos = { x: 0, y: 0 };
  private lis = new Map<SessionEvent, Set<() => void>>();
  private toastId = 0;
  private timer = 0;
  private debounce = 0;

  constructor(public platform: Platform) {
    this.setPlatform(platform);
    document.addEventListener("visibilitychange", () => { if (document.hidden) void this.save("hidden"); });
    window.addEventListener("pagehide", () => { void this.save("pagehide"); });
  }

  setPlatform(p: Platform): void {
    this.platform = p;
    this.sm = new SaveManager(p.adapter, deviceTag());
  }

  on(ev: SessionEvent, fn: () => void): void {
    let s = this.lis.get(ev);
    if (!s) { s = new Set(); this.lis.set(ev, s); }
    s.add(fn);
  }
  emit(ev: SessionEvent): void { for (const f of this.lis.get(ev) ?? []) f(); }

  get me(): CharacterProfile { return this.world.profiles.get(this.charId)!; }
  get pos(): { x: number; y: number } { const c = this.world.characters.get(this.charId)!; return c; }

  start(world: World, charId: string, slot: number): void {
    this.world = world;
    this.charId = charId;
    this.slot = slot;
    this.selected = null;
    this.conflict = null;
    const c = world.characters.get(charId)!;
    this.lastSavedPos = { x: c.x, y: c.y };
    world.on((e) => {
      if (e.type === "tx" && e.tx.kind !== "discovery") {
        this.dirty = true;
        window.clearTimeout(this.debounce);
        if (e.tx.kind !== "extraction") this.debounce = window.setTimeout(() => void this.save("action"), 2500);
      }
    });
    window.clearInterval(this.timer);
    this.timer = window.setInterval(() => {
      const p = this.pos;
      if (Math.hypot(p.x - this.lastSavedPos.x, p.y - this.lastSavedPos.y) > 4) this.dirty = true;
      if (this.dirty && !this.saving && !this.conflict && Date.now() - this.lastSaveAt > 12000) void this.save("auto");
    }, 3000);
    this.emit("world");
    this.emit("change");
  }
  stop(): void { window.clearInterval(this.timer); window.clearTimeout(this.debounce); }

  toast(text: string, bad = false): void {
    this.toasts.push({ id: ++this.toastId, text, bad, at: Date.now() });
    if (this.toasts.length > 5) this.toasts.shift();
    this.emit("toast");
  }

  select(x: number, y: number): void { this.selected = { x, y }; this.emit("selected"); }
  deselect(): void { this.selected = null; this.emit("selected"); }

  private result(r: ActionResult): ActionResult {
    if (r.ok) this.toast(r.msg); else this.toast(r.error, true);
    this.emit("change");
    return r;
  }
  dig(x: number, y: number): ActionResult { return this.result(this.world.dig(this.charId, x, y)); }
  build(x: number, y: number, type: number): ActionResult { return this.result(this.world.build(this.charId, x, y, type)); }
  demolish(x: number, y: number): ActionResult { return this.result(this.world.demolish(this.charId, x, y)); }
  dump(lot: string, mg: number): ActionResult { return this.result(this.world.dump(this.charId, lot, mg)); }
  craft(id: string, n = 1): ActionResult { return this.result(this.world.craft(this.charId, id, n)); }

  async save(reason: string, force = false): Promise<SaveResult | null> {
    if (!this.world || this.saving || this.slot <= 0) return null;
    if (this.conflict && !force) return null;
    this.saving = true;
    this.saveStatus = "saving…";
    this.emit("save");
    window.clearTimeout(this.debounce);
    const pos = { ...this.pos };
    let res: SaveResult;
    try { res = await this.sm.save(this.world, this.slot, force); } catch (e) { res = { status: "failed", error: String(e) }; }
    this.saving = false;
    if (res.status === "saved") {
      this.dirty = false; this.lastSaveAt = Date.now(); this.saveCount++; this.lastSavedPos = pos; this.conflict = null;
      this.saveStatus = `saved (revision ${res.rev})${res.offline ? " — kept on this device, will sync" : ""}`;
    } else if (res.status === "conflict") {
      this.conflict = { cloudRev: res.cloudRev, localRev: res.localRev, cloudSavedAt: res.cloudSavedAt, cloudDev: res.cloudDev };
      this.saveStatus = "waiting for your choice (saved elsewhere)";
      this.emit("conflict");
    } else {
      this.saveStatus = "save failed — will retry (" + res.error + ")";
      this.dirty = true;
    }
    this.emit("save");
    return res;
  }

  newCharacterId(): string { return randomId("chr"); }
}
