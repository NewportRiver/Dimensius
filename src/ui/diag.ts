// DIM-TES-001 — developer diagnostics: conservation, ledgers, valuations, chunks, saves, performance, tests.
import { Session } from "../app/session";
import { serializeWorld } from "../persist/serialize";
import { CATEGORIES, CATEGORY_LABEL, Category } from "../sim/ledger";
import { GENESIS_MICRO, valueOf } from "../sim/economy";
import { MATERIAL_LIST, fmtMass, fmtUsd, lotMat } from "../sim/materials";
import { GEN_VERSION } from "../sim/worldgen";
import { SAVE_VERSION } from "../persist/serialize";
import { TestResult, runAcceptance } from "../tests/selftest";
import { clear, h } from "./dom";
import { ago } from "./util";

const TABS = ["Overview", "Materials", "Ledger", "Economy", "Saves", "Tests"] as const;
type Tab = (typeof TABS)[number];

export class Diag {
  el: HTMLElement | null = null;
  tab: Tab = "Overview";
  body: HTMLElement | null = null;
  timer = 0;
  results: TestResult[] = [];
  running = "";
  cache: { at: number; v: ReturnType<NonNullable<Session["world"]>["verify"]> | null } = { at: 0, v: null };
  sizes = "";

  constructor(private s: Session, private stats: () => { fps: number; views: number; zoom: number }, private root: HTMLElement) {}

  open(): void {
    if (this.el) return;
    this.el = h("div", { id: "diag" });
    this.root.append(this.el);
    this.build();
    this.timer = window.setInterval(() => { if (this.tab !== "Tests" || !this.running) this.render(); }, 900);
  }
  close(): void { window.clearInterval(this.timer); this.el?.remove(); this.el = null; this.body = null; }

  private build(): void {
    if (!this.el) return;
    clear(this.el);
    const tabs = h("div", { class: "tabs" });
    for (const t of TABS) tabs.append(h("div", { class: "tab" + (t === this.tab ? " on" : ""), text: t, onclick: () => { this.tab = t; this.build(); } }));
    tabs.append(h("div", { style: { flex: "1" } }), h("button", { class: "btn small", text: "Close", onclick: () => this.close() }));
    this.body = h("div", { class: "body" });
    this.el.append(h("div", { style: { padding: "6px 8px", color: "var(--gold2)", fontWeight: "700" }, text: "DIMENSIUS · Developer diagnostics · DIM-TES-001" }), tabs, this.body);
    this.render();
  }

  private render(): void {
    const b = this.body;
    if (!b) return;
    const top = b.scrollTop;
    clear(b);
    const w = this.s.world;
    if (this.tab === "Tests") this.tests(b);
    else if (!w) b.append(h("div", { class: "parch", text: "Open a world to see live data. The Tests tab works without one." }));
    else if (this.tab === "Overview") this.overview(b);
    else if (this.tab === "Materials") this.materials(b);
    else if (this.tab === "Ledger") this.ledger(b);
    else if (this.tab === "Economy") this.economy(b);
    else this.saves(b);
    b.scrollTop = top;
  }

  private verify() {
    const w = this.s.world;
    if (!this.cache.v || Date.now() - this.cache.at > 1500) this.cache = { at: Date.now(), v: w.verify() };
    return this.cache.v!;
  }
  private table(head: string[], rows: (string | number | HTMLElement)[][]): HTMLElement {
    return h("table", {}, h("tr", {}, ...head.map((x) => h("th", { text: x }))), ...rows.map((r) => h("tr", {}, ...r.map((c) => h("td", {}, typeof c === "object" ? c : String(c))))));
  }

  private overview(b: HTMLElement): void {
    const s = this.s, w = s.world, v = this.verify(), c = s.pos, st = this.stats();
    const mem = (performance as unknown as { memory?: { usedJSHeapSize: number } }).memory;
    const ok = (t: boolean, a: string, bad: string) => h("span", { class: t ? "ok" : "bad", text: t ? a : bad });
    b.append(this.table(["World", ""], [
      ["World id", w.worldId], ["Seed", w.seed], ["Generator version", `${w.genVersion} (current ${GEN_VERSION})`], ["Save format version", SAVE_VERSION],
      ["Player id", s.platform.playerId], ["Character id", s.charId], ["Position", `${c.x.toFixed(2)}, ${c.y.toFixed(2)}`],
      ["Chunk coordinates", `${Math.floor(c.x / 16)}, ${Math.floor(c.y / 16)}`],
      ["Active chunks (simulation / drawn)", `${w.loadedCount()} / ${st.views}`], ["Discovered chunks", w.discovered.size], ["Changed chunks (saved)", w.mods.size],
      ["Frame rate (this device)", `${st.fps.toFixed(0)} fps · zoom ×${st.zoom}`], ["JS memory", mem ? `${(mem.usedJSHeapSize / 1048576).toFixed(1)} MB` : "not reported by this browser"],
      ["Save", `${s.saveStatus}; last size ${s.sm.lastBytes} chars (${(s.sm.lastBytes / 1024).toFixed(1)} KB); storage: ${s.platform.adapter.name}`],
    ]));
    b.append(h("h3", { text: "Conservation" }), h("div", {}, ok(v.ok, "✓ every element balances — discrepancy 0", "✗ DISCREPANCY DETECTED"), h("span", { class: "muted", text: `  (total accounted: ${fmtMass(v.ledger.totalMassMg)})` })));
    for (const e of [...v.ledger.errors, ...v.money, ...v.structures]) b.append(h("div", { class: "bad", text: e }));
    b.append(this.table(["Element", "Entered the world (mg)", "Accounted now (mg)", "Discrepancy (mg)"], v.ledger.elements.map((e) => [e.name, Number(e.expected).toLocaleString(), Number(e.actual).toLocaleString(), h("span", { class: e.delta === "0" ? "ok" : "bad", text: e.delta })])));
    b.append(h("h3", { text: "Where the matter is" }), this.table(["Place", "Mass", "Reference value"], CATEGORIES.map((c2) => [CATEGORY_LABEL[c2], fmtMass(v.ledger.byCategory[c2]), fmtUsd(valueOf(w.ledger.catTotals[c2], "ref"))])));
  }

  private materials(b: HTMLElement): void {
    const w = this.s.world;
    const rows = MATERIAL_LIST.map((m) => {
      const per = {} as Record<Category, number>;
      let tot = 0;
      for (const c of CATEGORIES) { let q = 0; for (const [lot, v] of w.ledger.catTotals[c]) if (lotMat(lot) === m.id) q += v; per[c] = q; tot += q; }
      return { m, per, tot };
    }).filter((r) => r.tot > 0);
    b.append(this.table(["Material", ...CATEGORIES.map((c) => CATEGORY_LABEL[c]), "Total", "Ref. value / kg", "Total ref. value"],
      rows.map(({ m, per, tot }) => [m.name, ...CATEGORIES.map((c) => (per[c] ? fmtMass(per[c]) : "–")), fmtMass(tot), fmtUsd(m.refValue), fmtUsd(Number((BigInt(tot) * BigInt(m.refValue)) / 1_000_000n))])));
    b.append(h("div", { class: "muted", text: "Reference value is an informational price per kilogram. It is not currency and is never created, spent or withdrawn." }));
  }

  private ledger(b: HTMLElement): void {
    const L = this.s.world.ledger;
    b.append(this.table(["Kind", "Count"], [...Object.entries(L.counts).map(([k, v]) => [k, v] as [string, number]), ["REFUSED (invalid)", L.rejected]]));
    if (L.lastRejections.length) b.append(h("h3", { text: "Recent refusals" }), ...L.lastRejections.slice(0, 6).map((r) => h("div", { class: "muted", text: `${r.id}: ${r.reason}` })));
    const rows = L.history.slice(-60).reverse().map((t) => {
      let mg = 0;
      for (const c of t.credits) mg += c.qty;
      return [t.id, t.kind, t.label, fmtMass(mg), `${t.debits.length}→${t.credits.length}`];
    });
    b.append(h("h3", { text: "Transformation & transaction history (latest 60)" }), this.table(["id", "kind", "what", "moved", "lines"], rows));
    b.append(h("div", { class: "muted", text: "Discovery = matter entering the world once. Extraction/construction/demolition = moves. Transformation/recycling = element-balanced changes. 'Creation' is never allowed." }));
  }

  private economy(b: HTMLElement): void {
    const w = this.s.world, m = w.money;
    b.append(h("h3", { text: "Simulated money (micro-dollars, whole numbers)" }),
      this.table(["Account", "Balance"], [...m.balances.entries()].map(([k, v]) => [k, `${fmtUsd(v)}  (${v.toLocaleString()} µ$)`])),
      h("div", { class: m.verify().length ? "bad" : "ok", text: m.verify().length ? m.verify().join("; ") : `✓ money supply equals the $${GENESIS_MICRO / 1e6} genesis capital; redeemable total ${fmtUsd(m.redeemableTotal())}` }),
      h("div", { class: "muted", text: "Protected genesis capital cannot be spent. No redeemable balance can be created in this milestone. No wallet, keys or exchange are connected." }),
      h("h3", { text: "Valuations (informational, separate from money)" }),
      this.table(["Place", "Reference value", "Dynamic market value"], CATEGORIES.map((c) => [CATEGORY_LABEL[c], fmtUsd(valueOf(w.ledger.catTotals[c], "ref")), fmtUsd(valueOf(w.ledger.catTotals[c], "market", m))])),
      h("h3", { text: "Fee schedule & regional factors (empty slots for later milestones)" }),
      this.table(["Field", "Value"], [["Transfer fee (basis points)", m.fees.transferFeeBps], ["Market fee (basis points)", m.fees.marketFeeBps],
        ...m.regions.flatMap((r) => Object.entries(r).map(([k, v]) => [`${r.regionId} · ${k}`, String(v)] as [string, string]))]),
      h("h3", { text: "Ownership" }), h("div", { class: "muted", text: `World ${w.worldId} is its own entity. Citizens: ${[...w.profiles.values()].map((p) => `${p.name} (${p.charId}, account ${p.playerId})`).join("; ")}. Structures record their owner's character id.` }));
  }

  private saves(b: HTMLElement): void {
    const s = this.s;
    b.append(this.table(["Save", ""], [["Revision this device is based on", s.sm.baseRev], ["Device tag / session", `${s.sm.dev} / ${s.sm.session}`], ["Storage", s.platform.adapter.name + (s.platform.adapter.supportsVersions ? " (versioned writes)" : "")],
      ["Status", s.saveStatus], ["Unsaved changes", s.dirty ? "yes" : "no"], ["Saves this session", s.saveCount], ["Last save", s.lastSaveAt ? ago(s.lastSaveAt) : "–"]]));
    b.append(h("button", { class: "btn small", text: "Measure save size now", onclick: () => { const t0 = performance.now(); const sw = serializeWorld(s.world); const ms = performance.now() - t0; const lines = Object.entries(sw.parts).map(([k, v]) => `${k}: ${v.length.toLocaleString()} chars`); this.sizes = `${lines.join("  ·  ")}  (snapshot ${ms.toFixed(1)} ms; every part must stay under ~150 KB)`; this.render(); } }));
    if (this.sizes) b.append(h("div", { class: "mono", style: { margin: "8px 0", wordBreak: "break-word" }, text: this.sizes }));
  }

  private tests(b: HTMLElement): void {
    const run = async (only?: string) => {
      if (this.running) return;
      this.running = only ?? "all";
      this.results = [];
      this.render();
      await runAcceptance({ only, onResult: (r) => { this.results.push(r); this.render(); } });
      this.running = "";
      (window as unknown as { __DIM_TEST_RESULTS__?: TestResult[] }).__DIM_TEST_RESULTS__ = this.results;
      this.render();
    };
    b.append(h("div", { class: "row", style: { flexWrap: "wrap", marginBottom: "8px" } },
      h("button", { class: "btn gold" + (this.running ? " off" : ""), text: this.running ? `Running ${this.running}…` : "Run all acceptance tests (incl. 10,000-action stress)", onclick: () => void run() }),
      h("button", { class: "btn small" + (this.running ? " off" : ""), text: "Stress test only", onclick: () => void run("T16") })));
    b.append(h("div", { class: "muted", text: "Tests run on throw-away worlds — your own world is never touched. Times are from this device only. Rotation (test 8) is checked in a real browser run, see the project notes." }));
    for (const r of this.results) b.append(h("div", { class: "parch card", style: { color: r.pass ? "#1d4d26" : "#7a1d16" } }, h("h4", { text: `${r.pass ? "PASS" : "FAIL"} · ${r.name}` }), h("div", { style: { fontSize: "12.5px" }, text: r.detail }), h("div", { class: "muted", style: { color: "#4a3a1a" }, text: `${r.ms.toFixed(0)} ms` })));
    if (this.results.length && !this.running) {
      const pass = this.results.filter((r) => r.pass).length;
      b.append(h("div", { class: pass === this.results.length ? "ok" : "bad", style: { fontWeight: "700", marginTop: "6px" }, text: `${pass} / ${this.results.length} passed` }));
    }
  }
}
