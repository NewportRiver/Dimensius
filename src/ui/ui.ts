// DIM-TES-001 — responsive interface (DOM over the game canvas). Panels re-flow with the viewport; no state lives here.
import { Input } from "../app/input";
import { Session } from "../app/session";
import { SLOTS } from "../persist/save";
import { SaveCorrupt } from "../persist/serialize";
import {
  ATTR_BASE, ATTR_INFO, ATTR_MAX, ATTR_MIN, ATTR_POOL, Appearance, Attributes, CharacterProfile, HAIR_COLOR, HAIR_STYLES, OUTFIT, SKIN, capacityMg, digCooldownMs, randomId, reachTiles,
} from "../sim/character";
import { MATERIALS, MATERIAL_LIST, fmtMass } from "../sim/materials";
import { RECIPES, Recipe } from "../sim/recipes";
import { BLOCKS, FLOORS, STRUCTURE_ORDER, kg } from "../sim/tiles";
import { World } from "../sim/world";
import { CHUNK } from "../sim/worldgen";
import { drawCharacter } from "../render/art";
import { Diag } from "./diag";
import { deps } from "../render/scene";
import { $, clear, h } from "./dom";
import { ago, download, elementPercents, matElements } from "./util";

type SheetKind = "bag" | "build" | "craft" | "menu";
const ADJ = ["Amber", "Quiet", "Iron", "Golden", "Misty", "Brisk", "Hollow", "Silver", "Wild", "Ember"];
const NOUN = ["River", "Ridge", "Meadow", "Harbor", "Forge", "Vale", "Grove", "Cairn", "Fjord", "Mesa"];
const randomSeed = (): string => `${ADJ[Math.floor(Math.random() * ADJ.length)]}-${NOUN[Math.floor(Math.random() * NOUN.length)]}-${Math.floor(Math.random() * 900 + 100)}`;

export class UI {
  root = $("ui");
  sheetKind: SheetKind | null = null;
  sheet: HTMLElement | null = null;
  screen: HTMLElement | null = null;
  hudEl: HTMLElement | null = null;
  cardEl: HTMLElement | null = null;
  chip!: { name: HTMLElement; bar: HTMLElement; txt: HTMLElement; coords: HTMLElement };
  reachEl: HTMLElement | null = null;
  toastEl!: HTMLElement;
  diag: Diag;
  lastAct = 0;
  playing = false;
  coordTaps = 0;
  private coordTimer = 0;

  constructor(public session: Session, public input: Input, public stats: () => { fps: number; views: number; zoom: number }) {
    this.diag = new Diag(session, stats, this.root);
    session.on("change", () => { this.updateHud(); if (this.playing) { this.renderCard(); this.renderSheet(); } });
    session.on("hud", () => this.updateHud());
    session.on("selected", () => { this.renderCard(); if (this.sheetKind === "build") this.renderSheet(); });
    session.on("toast", () => this.renderToasts());
    session.on("conflict", () => this.showConflict());
    window.addEventListener("keydown", (e) => this.key(e));
    this.wireTextFields();
    this.wireDragScroll();
  }

  /** Finger scrolling for panels and forms: starts after only 3 px of movement and keeps momentum (more responsive than the browser's own slop). */
  private wireDragScroll(): void {
    const SEL = ".screen, #sheet .bd, #diag .body, #card";
    let active: number | null = null; // pointer ids can be negative on iOS: never compare with >= 0
    let sc: HTMLElement | null = null;
    let startY = 0, lastY = 0, lastT = 0, vel = 0, dragging = false, raf = 0, swallow = 0;
    const pick = (t: EventTarget | null): HTMLElement | null => {
      let el = t instanceof Element ? (t.closest(SEL) as HTMLElement | null) : null;
      while (el) {
        if (el.scrollHeight > el.clientHeight + 1) return el;
        el = el.parentElement ? (el.parentElement.closest(SEL) as HTMLElement | null) : null;
      }
      return null;
    };
    document.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse") return;
      cancelAnimationFrame(raf);
      const el = pick(e.target);
      if (!el) return;
      if (active !== null && e.isPrimary) { active = null; sc = null; dragging = false; } // a missed finger-up never blocks the next drag
      if (active !== null) return;
      active = e.pointerId; sc = el; startY = lastY = e.clientY; lastT = e.timeStamp; vel = 0; dragging = false;
    }, true);
    document.addEventListener("pointermove", (e) => {
      if (e.pointerId !== active || !sc) return;
      if (!dragging) { if (Math.abs(e.clientY - startY) < 3) return; dragging = true; if (document.activeElement instanceof HTMLInputElement && e.target !== document.activeElement) (document.activeElement as HTMLElement).blur(); }
      const dy = e.clientY - lastY, dt = Math.max(1, e.timeStamp - lastT);
      sc.scrollTop -= dy;
      vel = 0.6 * vel + 0.4 * (dy / dt);
      lastY = e.clientY; lastT = e.timeStamp;
      e.preventDefault();
    }, { capture: true, passive: false });
    const end = (e: PointerEvent) => {
      if (e.pointerId !== active) return;
      const el = sc, was = dragging;
      active = null; sc = null; dragging = false;
      if (!el || !was) return;
      swallow = performance.now() + 120; // a drag is not a tap
      let v = Math.abs(vel) > 0.05 ? vel : 0, last = performance.now();
      const step = (t: number) => {
        const dt = t - last; last = t;
        el.scrollTop -= v * dt;
        v *= Math.pow(0.0025, dt / 1000);
        if (Math.abs(v) > 0.02) raf = requestAnimationFrame(step);
      };
      if (v) raf = requestAnimationFrame(step);
    };
    document.addEventListener("pointerup", end, true);
    document.addEventListener("pointercancel", end, true);
    document.addEventListener("click", (e) => { if (performance.now() < swallow) { e.stopPropagation(); e.preventDefault(); } }, true);
  }

  // ------------------------------------------------------------------ screens
  private setScreen(el: HTMLElement | null): void {
    this.screen?.remove();
    this.screen = el;
    deps.screenOpen = !!el;
    if (el) this.root.append(el);
    document.body.classList.remove("kb");
  }

  /** Text fields on phones: Enter or a tap elsewhere closes the keyboard; the form stays scrollable above it. */
  private wireTextFields(): void {
    const isField = (t: EventTarget | null) => t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement;
    document.addEventListener("focusin", (e) => {
      if (!isField(e.target)) return;
      document.body.classList.add("kb");
      const el = e.target as HTMLElement;
      // scroll only the form itself (scrollIntoView would also shove the locked page, leaving no way back up)
      window.setTimeout(() => {
        const sc = el.closest(".screen") as HTMLElement | null;
        if (!sc) return;
        const r = el.getBoundingClientRect(), sr = sc.getBoundingClientRect();
        sc.scrollTo({ top: Math.max(0, sc.scrollTop + (r.top - sr.top) - sr.height * 0.2), behavior: "smooth" });
      }, 320);
    });
    document.addEventListener("focusout", () => window.setTimeout(() => { if (!isField(document.activeElement)) document.body.classList.remove("kb"); }, 50));
    document.addEventListener("keydown", (e) => {
      if (isField(e.target) && (e.key === "Enter" || e.key === "Escape")) { e.preventDefault(); (e.target as HTMLElement).blur(); }
    });
    document.addEventListener("pointerdown", (e) => {
      if (isField(document.activeElement) && !isField(e.target)) (document.activeElement as HTMLElement).blur();
    }, true);
    // the locked page must never be scrolled away from the top-left
    const home = () => { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; document.body.scrollTop = 0; const a = document.getElementById("app"); if (a) { a.scrollTop = 0; a.scrollLeft = 0; } };
    document.addEventListener("scroll", (e) => { const t = e.target; if (t === document || t === document.documentElement || t === document.body || (t as HTMLElement)?.id === "app" || (t as HTMLElement)?.id === "ui") home(); }, true);
    const vv = window.visualViewport;
    const fit = () => {
      const st = document.documentElement.style;
      st.setProperty("--appH", vv ? `${Math.round(vv.height)}px` : "100%");
      st.setProperty("--appT", vv ? `${Math.round(vv.offsetTop)}px` : "0px");
    };
    vv?.addEventListener("resize", fit);
    vv?.addEventListener("scroll", fit);
    fit();
  }

  async showTitle(note?: string): Promise<void> {
    this.playing = false;
    this.session.paused = true;
    this.closeSheet(); this.diag.close();
    this.hudEl?.classList.add("hidden"); this.cardEl?.classList.add("hidden");
    const slotsBox = h("div", { class: "slots" }, h("div", { class: "muted", text: "Looking for your worlds…" }));
    const fileIn = h("input", { type: "file", accept: ".json,application/json", class: "hidden" });
    const scr = h("div", { class: "screen" },
      h("h1", { class: "title", text: "DIMENSIUS" }),
      h("div", { class: "tag2", text: "Live a life. Discover a world. Build a civilization. Leave a legacy." }),
      note ? h("div", { class: "parch card", text: note }) : null,
      slotsBox,
      h("div", { class: "row", style: { marginTop: "16px", flexWrap: "wrap", justifyContent: "center" } },
        h("button", { class: "btn small", text: "Restore a backup file", onclick: () => fileIn.click() }),
        h("button", { class: "btn small", text: "Diagnostics", onclick: () => this.diag.open() }),
      ),
      fileIn,
      h("div", { class: "muted", style: { marginTop: "14px", textAlign: "center" }, text: `Playing as ${this.session.platform.displayName}${this.session.platform.guest ? " (guest)" : ""} · saves: ${this.session.platform.adapter.name} · Newport River Company · Milestone DIM-TES-001` }),
    );
    fileIn.addEventListener("change", async () => {
      const f = fileIn.files?.[0];
      if (!f) return;
      try {
        const world = await this.session.sm.importBundle(await f.text(), (p) => this.setLoading(`Checking backup… ${Math.round(p * 100)}%`));
        const infos = await this.session.sm.listSlots();
        const free = SLOTS.find((s, i) => !infos[i]);
        if (!free) { this.showTitle("All three world slots are in use. A backup can only be restored into an empty slot."); return; }
        const id = [...world.characters.keys()].find((c) => world.profiles.get(c)?.playerId === this.session.platform.playerId) ?? [...world.characters.keys()][0]!;
        this.session.sm.baseRev = 0;
        this.startGame(world, id, free);
        await this.session.save("import");
        this.session.toast("Backup restored");
      } catch (e) { this.showTitle("That backup could not be used: " + (e instanceof Error ? e.message : String(e))); }
    });
    this.setScreen(scr);
    const infos = await this.session.sm.listSlots();
    clear(slotsBox);
    SLOTS.forEach((slot, i) => {
      const info = infos[i];
      const card = h("div", { class: "panel slot" });
      if (!info) {
        card.append(h("h3", { text: `World ${slot}` }), h("div", { class: "muted", text: "Empty — a fresh world waits to be discovered." }),
          h("button", { class: "btn gold", style: { marginTop: "10px" }, text: "New World", onclick: () => this.showCreate(slot) }));
      } else {
        const m = info.manifest;
        card.append(h("h3", { text: m.charNames[0] ?? "Citizen" }),
          h("div", { class: "muted", text: `Seed: ${m.seed}` }),
          h("div", { class: "muted", text: `Revision ${m.rev} · ${m.discovered} areas explored` }),
          h("div", { class: "muted", text: `Saved ${ago(m.savedAt)} ${m.dev === this.session.sm.dev ? "on this device" : "on another device"}` }),
          h("button", { class: "btn gold", style: { marginTop: "10px" }, text: "Play", onclick: () => this.playSlot(slot) }));
      }
      slotsBox.append(card);
    });
  }

  setLoading(text: string): void {
    this.setScreen(h("div", { class: "screen", style: { justifyContent: "center" } }, h("h1", { class: "title", text: "DIMENSIUS" }), h("div", { class: "parch", id: "loadtxt", text })));
  }

  async playSlot(slot: number): Promise<void> {
    this.setLoading("Opening your world…");
    try {
      const { world } = await this.session.sm.load(slot, (p) => { const t = document.getElementById("loadtxt"); if (t) t.textContent = `Rebuilding the world… ${Math.round(p * 100)}%`; });
      const id = [...world.characters.keys()].find((c) => world.profiles.get(c)?.playerId === this.session.platform.playerId) ?? [...world.characters.keys()][0]!;
      this.startGame(world, id, slot);
    } catch (e) {
      const msg = e instanceof SaveCorrupt ? e.message : "could not be opened (" + (e instanceof Error ? e.message : String(e)) + ")";
      const { manifest } = await this.session.sm.readManifest(slot).catch(() => ({ manifest: null }));
      const scr = h("div", { class: "screen", style: { justifyContent: "center" } },
        h("h1", { class: "title", text: "DIMENSIUS" }),
        h("div", { class: "panel", style: { padding: "14px", maxWidth: "520px" } },
          h("h3", { text: "This save needs attention" }),
          h("p", { text: `Your world was not changed or deleted. It ${msg}.` }),
          h("div", { class: "row", style: { flexWrap: "wrap" } },
            h("button", { class: "btn", text: "Try again", onclick: () => this.playSlot(slot) }),
            ...(manifest?.checkpoints ?? []).map((cp) => h("button", { class: "btn", text: `Open older copy (rev ${cp.rev})`, onclick: async () => {
              this.setLoading("Opening older copy…");
              try {
                const r = await this.session.sm.loadCheckpoint(slot, cp);
                const id = [...r.world.characters.keys()][0]!;
                this.startGame(r.world, id, slot);
                this.session.dirty = false;
                this.session.toast(`Opened the copy from revision ${cp.rev}. Saving will replace the newer one.`);
              } catch (e2) { this.showTitle("That older copy could not be opened either: " + String(e2)); }
            } })),
            h("button", { class: "btn", text: "Back", onclick: () => this.showTitle() }),
          ),
        ),
      );
      this.setScreen(scr);
    }
  }

  // ------------------------------------------------------------------ character creation
  showCreate(slot: number): void {
    let name = "";
    const app: Appearance = { skin: 1, hair: 0, hairColor: 1, outfit: 0 };
    const attrs: Attributes = { str: ATTR_BASE, dex: ATTR_BASE, int: ATTR_BASE, end: ATTR_BASE, per: ATTR_BASE };
    let seed = randomSeed();
    const preview = h("canvas", { id: "preview", width: 16, height: 16 });
    const drawPreview = () => { const c = preview.getContext("2d")!; c.clearRect(0, 0, 16, 16); drawCharacter(c, 0, 0, 0, 0, app); };
    const pool = () => ATTR_POOL - (Object.values(attrs).reduce((s, v) => s + v, 0) - ATTR_BASE * 5);
    const attrBox = h("div");
    const err = h("div", { class: "bad", style: { minHeight: "18px" } });
    const renderAttrs = () => {
      clear(attrBox);
      attrBox.append(h("div", { class: "muted", text: `Points left to spend: ${pool()}` }));
      for (const a of ATTR_INFO) {
        attrBox.append(h("div", { class: "attr" },
          h("div", { class: "n" }, h("b", { text: a.name, style: { width: "auto", textAlign: "left" } }), h("div", { class: "muted", text: a.blurb })),
          h("button", { class: "btn small", text: "−", onclick: () => { if (attrs[a.id] > ATTR_MIN) { attrs[a.id]--; renderAttrs(); } } }),
          h("b", { text: String(attrs[a.id]) }),
          h("button", { class: "btn small", text: "+", onclick: () => { if (attrs[a.id] < ATTR_MAX && pool() > 0) { attrs[a.id]++; renderAttrs(); } } }),
        ));
      }
      attrBox.append(h("div", { class: "muted", text: `Bag holds ${fmtMass(capacityMg(attrs))} · digs every ${(digCooldownMs(attrs) / 1000).toFixed(2)} s · reach ${reachTiles(attrs).toFixed(1)} tiles` }));
    };
    const sw = (list: string[], key: keyof Appearance) => {
      const box = h("div", { class: "swatches" });
      const paint = () => { clear(box); list.forEach((c, i) => box.append(h("div", { class: "swatch" + (app[key] === i ? " on" : ""), style: { background: c }, onclick: () => { app[key] = i; paint(); drawPreview(); } }))); };
      paint();
      return box;
    };
    const hairBox = h("div", { class: "swatches" });
    const paintHair = () => { clear(hairBox); HAIR_STYLES.forEach((s, i) => hairBox.append(h("button", { class: "btn small" + (app.hair === i ? " gold" : ""), text: s, onclick: () => { app.hair = i; paintHair(); drawPreview(); } }))); };
    paintHair();
    renderAttrs(); drawPreview();
    const nameIn = h("input", { type: "text", maxlength: 16, placeholder: "Your citizen's name", autocomplete: "off", enterkeyhint: "done" });
    nameIn.addEventListener("input", () => { name = nameIn.value; });
    const seedIn = h("input", { type: "text", maxlength: 32, value: seed, autocomplete: "off", enterkeyhint: "done" });
    seedIn.addEventListener("input", () => { seed = seedIn.value; });
    const begin = async () => {
      const nm = name.trim().replace(/\s+/g, " ");
      if (nm.length < 2) { err.textContent = "Please give your citizen a name (at least 2 letters)."; return; }
      if (pool() !== 0) { err.textContent = `Spend all your attribute points first (${pool()} left).`; return; }
      const sd = seed.trim() || randomSeed();
      this.setLoading("Discovering a new world…");
      const world = World.create({ worldId: randomId("wld"), seed: sd, createdAt: Date.now() });
      const p: CharacterProfile = { charId: randomId("chr"), playerId: this.session.platform.playerId, name: nm, appearance: { ...app }, attrs: { ...attrs }, createdAt: Date.now() };
      world.addCharacter(p, 0.5, 0.5);
      this.session.sm.baseRev = 0;
      this.startGame(world, p.charId, slot);
      const res = await this.session.save("new world");
      if (res && res.status === "conflict") { this.session.stop(); this.session.slot = 0; await this.showTitle("That slot was filled on another device while you were creating. Nothing was overwritten — open it from here, or pick another slot."); }
    };
    this.setScreen(h("div", { class: "screen" },
      h("h1", { class: "title", style: { fontSize: "34px" }, text: "NEW CITIZEN" }),
      h("div", { class: "form" },
        h("div", { class: "panel" }, h("h3", { text: "Identity" }), h("div", { class: "muted", text: "Name" }), nameIn,
          h("div", { class: "row", style: { marginTop: "10px", alignItems: "flex-start" } }, preview,
            h("div", { style: { flex: "1" } }, h("div", { class: "muted", text: "Skin" }), sw(SKIN, "skin"), h("div", { class: "muted", text: "Hair" }), hairBox, h("div", { class: "muted", text: "Hair colour" }), sw(HAIR_COLOR, "hairColor"), h("div", { class: "muted", text: "Outfit" }), sw(OUTFIT, "outfit")))),
        h("div", { class: "panel" }, h("h3", { text: "Attributes" }), attrBox,
          h("h3", { style: { marginTop: "12px" }, text: "World seed" }), h("div", { class: "muted", text: "The same seed always makes the same land." }), seedIn),
      ),
      err,
      h("div", { class: "row", style: { marginTop: "6px" } },
        h("button", { class: "btn", text: "Back", onclick: () => this.showTitle() }),
        h("button", { class: "btn gold", text: "Begin", onclick: begin })),
    ));
  }

  // ------------------------------------------------------------------ in game
  startGame(world: World, charId: string, slot: number): void {
    const c = world.characters.get(charId)!;
    if (world.isSolid(c.x, c.y)) { c.x = 0.5; c.y = 0.5; }
    this.session.paused = false;
    this.session.start(world, charId, slot);
    this.playing = true;
    this.setScreen(null);
    this.buildHud();
    this.hudEl!.classList.remove("hidden");
    this.renderCard();
    this.updateHud();
  }

  private buildHud(): void {
    if (this.hudEl) return;
    const name = h("div", { class: "nm" }), txt = h("div", { class: "muted" }), bar = h("i"), coords = h("div", { id: "coords" });
    this.chip = { name, bar, txt, coords };
    const chip = h("div", { class: "panel", id: "chip" }, name, h("div", { class: "bar" }, bar), txt, coords);
    coords.addEventListener("pointerdown", () => { // hidden diagnostics: tap the coordinates 3 times (or press `)
      this.coordTaps++; window.clearTimeout(this.coordTimer); this.coordTimer = window.setTimeout(() => (this.coordTaps = 0), 900);
      if (this.coordTaps >= 3) { this.coordTaps = 0; this.diag.open(); }
    });
    const top = h("div", { id: "hud" }, chip, h("div", { id: "topbtns" }, h("button", { class: "btn", text: "Menu", onclick: () => this.toggleSheet("menu") })));
    this.cardEl = h("div", { class: "panel hidden", id: "card" });
    this.toastEl = h("div", { id: "toasts" });
    const zone = h("div", { id: "stickzone" }), knob = h("div", { id: "knob" });
    zone.append(knob);
    this.input.bindStick(zone, knob);
    const act = (k: string, label: string, cb: () => void) => h("button", { class: "btn", onclick: cb }, label, h("kbd", { text: k }));
    const actions = h("div", { id: "actions" },
      h("button", { class: "btn gold", id: "digbtn", onclick: () => this.act() }, "Dig", h("kbd", { text: "E" })),
      act("I", "Bag", () => this.toggleSheet("bag")), act("C", "Craft", () => this.toggleSheet("craft")), act("B", "Build", () => this.toggleSheet("build")));
    this.hudEl = h("div", { style: { position: "absolute", inset: "0", pointerEvents: "none" } }, top, this.cardEl, this.toastEl, zone, actions);
    this.root.append(this.hudEl);
    this.input.onModeChange((t) => document.body.classList.toggle("touch", t));
  }

  private updateHud(): void {
    if (!this.playing || !this.chip) return;
    const s = this.session, w = s.world, p = s.me, c = s.pos;
    const cap = capacityMg(p.attrs), mass = w.invMass(s.charId);
    this.chip.name.textContent = p.name;
    this.chip.bar.style.width = Math.min(100, (mass / cap) * 100).toFixed(1) + "%";
    this.chip.bar.parentElement!.classList.toggle("full", mass / cap > 0.9);
    this.chip.txt.textContent = `Bag ${fmtMass(mass)} / ${fmtMass(cap)}`;
    this.chip.coords.textContent = `x ${Math.floor(c.x)}, y ${Math.floor(c.y)} · area ${Math.floor(c.x / CHUNK)},${Math.floor(c.y / CHUNK)} · ${s.saveStatus.startsWith("saved") ? "saved" : s.dirty ? "unsaved" : s.saveStatus}`;
    if (this.reachEl && s.selected) {
      const d = Math.hypot(s.selected.x + 0.5 - c.x, s.selected.y + 0.5 - c.y);
      const ok = d <= reachTiles(p.attrs);
      this.reachEl.textContent = ok ? "In reach" : "Too far — move closer";
      this.reachEl.className = ok ? "ok" : "bad";
    }
  }

  private renderToasts(): void {
    if (!this.toastEl) return;
    clear(this.toastEl);
    for (const t of this.session.toasts.filter((x) => Date.now() - x.at < 3600)) this.toastEl.append(h("div", { class: "toast" + (t.bad ? " bad" : ""), text: t.text }));
    window.setTimeout(() => this.renderToasts(), 3700);
  }

  act(): void {
    const s = this.session;
    if (!this.playing || s.paused) return;
    const now = performance.now();
    if (now - this.lastAct < digCooldownMs(s.me.attrs)) return;
    this.lastAct = now;
    let t = s.selected;
    if (!t) {
      const c = s.pos, f = s.world.characters.get(s.charId)!.facing;
      const d = [[0, 1], [0, -1], [-1, 0], [1, 0]][f]!;
      t = { x: Math.floor(c.x) + d[0]!, y: Math.floor(c.y) + d[1]! };
      s.select(t.x, t.y);
    }
    s.dig(t.x, t.y);
  }

  private key(e: KeyboardEvent): void {
    const tg = (e.target as HTMLElement | null)?.tagName;
    if (tg === "INPUT" || tg === "TEXTAREA") return;
    if (e.code === "Backquote" || e.code === "F3") { e.preventDefault(); this.diag.el ? this.diag.close() : this.diag.open(); return; }
    if (!this.playing) return;
    if (e.code === "Escape") { if (this.diag.el) this.diag.close(); else if (this.sheetKind) this.closeSheet(); else if (this.session.selected) this.session.deselect(); else this.toggleSheet("menu"); return; }
    if (e.repeat && e.code !== "KeyE" && e.code !== "Space") return;
    if (e.code === "KeyE" || e.code === "Space") this.act();
    else if (e.code === "KeyB") this.toggleSheet("build");
    else if (e.code === "KeyC") this.toggleSheet("craft");
    else if (e.code === "KeyI") this.toggleSheet("bag");
  }

  // ------------------------------------------------------------------ tile card
  renderCard(): void {
    const card = this.cardEl;
    if (!card) return;
    const s = this.session;
    const sel = s.selected;
    this.reachEl = null;
    if (!sel || !this.playing) { card.classList.add("hidden"); return; }
    clear(card);
    card.classList.remove("hidden");
    const w = s.world, t = w.tileAt(sel.x, sel.y);
    const bd = t.block ? BLOCKS[t.block] : undefined, fd = FLOORS[t.floor];
    card.append(h("div", { class: "row", style: { justifyContent: "space-between" } }, h("h3", { text: bd ? bd.name : fd?.name ?? "Unknown" }), h("button", { class: "btn small", text: "×", onclick: () => s.deselect() })));
    const lines: string[] = [];
    if (bd && !bd.structure) lines.push(`Top: ${bd.comp.map(([m, q]) => `${fmtMass(q)} ${MATERIALS[m]!.name}`).join(", ")}`);
    if (bd?.structure) {
      const rec = w.structAt(sel.x, sel.y);
      lines.push(`Built by ${rec?.owner === s.charId ? "you" : "another citizen"} from ${rec ? rec.lots.map(([l, q]) => `${fmtMass(q)} ${MATERIALS[l.slice(0, l.indexOf("#"))]!.name}`).join(", ") : "?"}`);
      lines.push(`Demolishing returns ${bd.structure.recoverBps / 100}% as materials; the rest becomes waste.`);
    }
    if (fd && fd.comp.length) lines.push(`${bd ? "Ground" : "Contains"}: ${fd.comp.map(([m, q]) => `${fmtMass(q)} ${MATERIALS[m]!.name}`).join(", ")} (${fd.name})`);
    else if (fd) lines.push(bd ? `Ground: ${fd.name}` : "Nothing left to dig here.");
    for (const l of lines) card.append(h("div", { class: "muted", text: l }));
    const comp = bd && !bd.structure ? bd.comp : fd?.comp ?? [];
    if (comp.length) card.append(h("div", { class: "els", text: "Made of: " + elementPercents(comp) }));
    card.append(h("div", { class: "muted", text: `Tile ${sel.x}, ${sel.y} · area ${t.chunk.cx},${t.chunk.cy}` }));
    this.reachEl = h("div", { class: "muted" });
    card.append(this.reachEl);
    const acts = h("div", { class: "acts" });
    const canDig = bd ? !bd.structure : !!fd?.digTo;
    if (canDig) acts.append(h("button", { class: "btn small gold", text: bd ? "Gather" : fd?.id === 4 ? "Scoop water" : "Dig ground", onclick: () => this.session.dig(sel.x, sel.y) }));
    if (bd?.structure) acts.append(h("button", { class: "btn small danger", text: "Demolish", onclick: () => this.session.demolish(sel.x, sel.y) }));
    if (!bd && fd && !fd.solid) acts.append(h("button", { class: "btn small", text: "Build here…", onclick: () => this.toggleSheet("build", true) }));
    card.append(acts);
    this.updateHud();
  }

  // ------------------------------------------------------------------ sheets
  toggleSheet(k: SheetKind, forceOpen = false): void {
    if (this.sheetKind === k && !forceOpen) { this.closeSheet(); return; }
    this.sheetKind = k;
    this.root.classList.add("sheet-open");
    if (!this.sheet) { this.sheet = h("div", { class: "panel", id: "sheet" }); this.root.append(this.sheet); }
    this.renderSheet();
  }
  closeSheet(): void { this.sheet?.remove(); this.sheet = null; this.sheetKind = null; this.root.classList.remove("sheet-open"); }

  private renderSheet(): void {
    const k = this.sheetKind, sh = this.sheet;
    if (!k || !sh) return;
    const prev = sh.querySelector(".bd")?.scrollTop ?? 0;
    clear(sh);
    const titles: Record<SheetKind, string> = { bag: "Bag", build: "Build", craft: "Craft", menu: "Menu" };
    const bd = h("div", { class: "bd" });
    sh.append(h("div", { class: "hd" }, h("h2", { text: titles[k] }), h("button", { class: "btn small", text: "Close", onclick: () => this.closeSheet() })), bd);
    if (k === "bag") this.fillBag(bd);
    else if (k === "build") this.fillBuild(bd);
    else if (k === "craft") this.fillCraft(bd);
    else this.fillMenu(bd);
    bd.scrollTop = prev;
  }

  private fillBag(bd: HTMLElement): void {
    const s = this.session, w = s.world, stock = w.ledger.stock(w.invAcct(s.charId));
    const cap = capacityMg(s.me.attrs), mass = w.invMass(s.charId);
    bd.append(h("div", { class: "kv" }, h("span", { text: "Carrying" }), h("b", { text: `${fmtMass(mass)} of ${fmtMass(cap)}` })), h("div", { class: "bar", style: { marginBottom: "10px" } }, h("i", { style: { width: Math.min(100, (mass / cap) * 100) + "%" } })));
    const by = new Map<string, [string, number][]>();
    for (const [lot, q] of stock) { const m = lot.slice(0, lot.indexOf("#")); (by.get(m) ?? by.set(m, []).get(m)!).push([lot, q]); }
    if (!by.size) bd.append(h("div", { class: "parch", text: "Your bag is empty. Walk up to a tree or rock, tap it, then press Dig." }));
    for (const m of MATERIAL_LIST) {
      const lots = by.get(m.id);
      if (!lots) continue;
      const total = lots.reduce((a, [, q]) => a + q, 0);
      bd.append(h("div", { class: "parch card" },
        h("h4", {}, h("span", { class: "sw", style: { background: m.color } }), m.name, h("span", { class: "tag", text: fmtMass(total) })),
        h("div", { class: "muted", style: { color: "#4a3a1a" }, text: "Made of " + matElements(m.id) }),
        ...lots.map(([lot, q]) => h("div", { class: "kv", style: { color: "#4a3a1a", alignItems: "center" } }, h("span", { text: this.origin(lot) }),
          h("span", {}, fmtMass(q), " ", h("button", { class: "btn small", style: { minHeight: "26px", padding: "1px 8px", marginLeft: "6px" }, text: "Dump " + fmtMass(Math.min(q, kg(10))), onclick: () => s.dump(lot, Math.min(q, kg(10))) }))))));
    }
  }
  private origin(lot: string): string {
    const o = lot.slice(lot.indexOf("#") + 1);
    if (o.startsWith("r:")) return "made by: " + (RECIPES.find((r) => r.id === o.slice(2))?.name ?? o.slice(2));
    if (o === "atm") return "from the air";
    return /^-?\d+,-?\d+$/.test(o) ? `found in area ${o}` : o;
  }

  private fillBuild(bd: HTMLElement): void {
    const s = this.session, w = s.world, sel = s.selected;
    let why = "";
    if (!sel) why = "Tap an empty tile in the world first.";
    else {
      const t = w.tileAt(sel.x, sel.y);
      if (t.block) why = "That tile is occupied.";
      else if (FLOORS[t.floor]?.solid) why = "You can't build on water.";
      else if (Math.hypot(sel.x + 0.5 - s.pos.x, sel.y + 0.5 - s.pos.y) > reachTiles(s.me.attrs)) why = "Too far — move closer.";
    }
    bd.append(h("div", { class: "parch card", text: sel ? `Target tile ${sel.x}, ${sel.y}. ${why || "Ready."}` : why }));
    for (const id of STRUCTURE_ORDER) {
      const d = BLOCKS[id]!, st = d.structure!;
      let missing = false;
      const cost = st.cost.map(([m, q]) => {
        let have = 0;
        for (const [l, v] of w.ledger.stock(w.invAcct(s.charId))) if (l.startsWith(m + "#")) have += v;
        const ok = have >= q; if (!ok) missing = true;
        return h("div", { class: "kv" }, h("span", { text: MATERIALS[m]!.name }), h("span", { class: "need " + (ok ? "ok" : "no"), text: `${fmtMass(Math.min(have, q))} / ${fmtMass(q)}` }));
      });
      bd.append(h("div", { class: "parch card" }, h("h4", { text: d.name }), h("div", { style: { fontSize: "13px" }, text: st.blurb }), ...cost,
        h("div", { style: { fontSize: "12px", opacity: ".8" }, text: `Demolishing recovers ${st.recoverBps / 100}%; the rest becomes waste.` }),
        h("button", { class: "btn small gold" + (why || missing ? " off" : ""), style: { marginTop: "6px" }, text: "Place", onclick: () => { if (why) { s.toast(why, true); return; } if (missing) { s.toast("Not enough materials in your bag", true); return; } s.build(sel!.x, sel!.y, id); } })));
    }
  }

  private fillCraft(bd: HTMLElement): void {
    const s = this.session, w = s.world;
    bd.append(h("div", { class: "parch card", text: "Every recipe lists exactly what goes in and what comes out — products, leftovers, waste and smoke. Nothing is created or lost." }));
    for (const r of RECIPES) bd.append(this.recipeCard(r, w));
  }
  private recipeCard(r: Recipe, w: World): HTMLElement {
    const s = this.session;
    const lots = (n: number) => {
      const plan = w.planCraft(s.charId, r, n);
      if (typeof plan === "string") return plan;
      if (r.station && !w.hasStationNear(s.charId, r.station)) return "Stand near a furnace";
      return "";
    };
    const mk = (n: number) => { const why = lots(n); return h("button", { class: "btn small gold" + (why ? " off" : ""), text: `Make ×${n}`, onclick: () => { const y = lots(n); if (y) s.toast(y, true); else s.craft(r.id, n); } }); };
    const ins = r.inputs.map((i) => h("div", { class: "kv" }, h("span", { text: `${MATERIALS[i.mat]!.name}${i.from === "atm" ? " (air)" : i.from === "waste" ? " (waste heap)" : ""}` }), h("span", { text: fmtMass(i.mg) })));
    const group = (role: string, label: string) => r.outputs.filter((o) => o.role === role).map((o) => h("div", { class: "kv" }, h("span", { text: `${label}: ${MATERIALS[o.mat]!.name}${o.to === "waste" ? " → waste heap" : o.to === "atm" ? " → air" : ""}` }), h("span", { text: fmtMass(o.mg) })));
    const why1 = lots(1);
    return h("div", { class: "parch card" }, h("h4", {}, r.name, r.station ? h("span", { class: "tag", text: "needs furnace" }) : null, r.kind === "recycling" ? h("span", { class: "tag", text: "recycling" }) : null),
      h("div", { style: { fontSize: "13px" }, text: r.blurb }), h("div", { class: "muted", style: { color: "#4a3a1a" }, text: "In" }), ...ins,
      h("div", { class: "muted", style: { color: "#4a3a1a" }, text: "Out" }), ...group("product", "Makes"), ...group("byproduct", "Leftover"), ...group("waste", "Waste"), ...group("emission", "Released"),
      h("div", { style: { fontSize: "12px", color: "#1d6b2e" }, text: "✓ balanced for every element, to the milligram" }),
      why1 ? h("div", { class: "need no", style: { fontSize: "12px" }, text: why1 }) : null,
      h("div", { class: "row", style: { marginTop: "6px" } }, mk(1), mk(5)));
  }

  private fillMenu(bd: HTMLElement): void {
    const s = this.session;
    const mb = (t: string, f: () => void, cls = "") => h("button", { class: "btn " + cls, style: { width: "100%", marginBottom: "8px" }, text: t, onclick: f });
    bd.append(
      h("div", { class: "parch card", text: `Save: ${s.saveStatus}${s.dirty ? " · unsaved changes" : ""}` }),
      ...(s.conflict ? [mb("Resolve save conflict…", () => this.showConflict(), "gold")] : []),
      mb("Save now", async () => { await s.save("manual"); this.renderSheet(); }, "gold"),
      mb("Diagnostics", () => { this.closeSheet(); this.diag.open(); }),
      mb("Download a backup file", async () => { try { await s.save("export"); download(`dimensius-${s.world.seed}-r${s.sm.baseRev}.json`, await s.sm.exportBundle(s.slot)); s.toast("Backup downloaded"); } catch (e) { s.toast("Backup failed: " + String(e), true); } }),
      h("div", { class: "muted", style: { margin: "6px 0" }, text: "Older copies (restore replaces the current state only when you save)" }),
    );
    const cpBox = h("div"); bd.append(cpBox);
    void s.sm.readManifest(s.slot).then(({ manifest }) => {
      if (!manifest || !manifest.checkpoints.length) { cpBox.append(h("div", { class: "muted", text: "None yet — they appear after a few saves." })); return; }
      for (const cp of manifest.checkpoints) cpBox.append(h("div", { class: "row", style: { marginBottom: "6px" } }, h("div", { style: { flex: "1" }, text: `Revision ${cp.rev} · ${ago(cp.savedAt)} · ${cp.dev === s.sm.dev ? "this device" : "other device"}` }),
        h("button", { class: "btn small", text: "Restore", onclick: () => this.confirm(`Replace your current game with revision ${cp.rev}? Anything done since then is set aside, not deleted.`, async () => {
          this.closeSheet(); this.setLoading("Restoring…");
          try { const r = await s.sm.loadCheckpoint(s.slot, cp); this.startGame(r.world, [...r.world.characters.keys()][0]!, s.slot); s.dirty = true; await s.save("restore", true); } catch (e) { await this.showTitle("Could not restore: " + String(e)); }
        }) })));
    });
    bd.append(
      h("h3", { style: { margin: "14px 0 6px" }, text: "Controls" }),
      h("div", { class: "parch", style: { fontSize: "13px", lineHeight: "1.5" }, text: "Move: WASD / arrows or the on-screen stick. Tap or click a tile to inspect it. Dig/Gather: E or Space (or the Dig button). Bag I · Craft C · Build B · Menu Esc. Diagnostics: ` key, or tap the coordinates three times." }),
      h("div", { style: { height: "10px" } }),
      mb("Save and return to title", async () => { await s.save("leave", !!s.conflict); this.closeSheet(); s.stop(); s.slot = 0; this.showTitle(); }),
    );
  }

  confirm(text: string, yes: () => void): void {
    const d = h("div", { class: "dlg" }, h("div", { class: "panel" }, h("p", { text }), h("div", { class: "row" },
      h("button", { class: "btn gold", text: "Yes", onclick: () => { d.remove(); yes(); } }), h("button", { class: "btn", text: "Cancel", onclick: () => d.remove() }))));
    this.root.append(d);
  }

  showConflict(): void {
    const s = this.session, c = s.conflict;
    if (!c) return;
    document.getElementById("conflict")?.remove();
    const d = h("div", { class: "dlg", id: "conflict" }, h("div", { class: "panel" },
      h("h3", { text: "This world was saved somewhere else" }),
      h("p", { text: `Another device (or tab) saved this world since you opened it here — cloud revision ${c.cloudRev}, ${ago(c.cloudSavedAt)}. The two versions are never mixed together, because that could duplicate materials.` }),
      h("div", { class: "row", style: { flexWrap: "wrap" } },
        h("button", { class: "btn gold", text: "Keep this device's version", onclick: async () => { d.remove(); await s.save("conflict-keep", true); s.toast("Saved. The other version is kept as an older copy."); } }),
        h("button", { class: "btn", text: "Load the other version", onclick: async () => { d.remove(); s.conflict = null; this.closeSheet(); await this.playSlot(s.slot); } }),
        h("button", { class: "btn small", text: "Decide later", onclick: () => d.remove() }))));
    this.root.append(d);
  }
}
