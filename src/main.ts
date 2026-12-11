// DIM-TES-001 — Dimensius entry point.
import Phaser from "phaser";
import { Input } from "./app/input";
import { initPlatform } from "./app/platform";
import { LocalAdapter } from "./persist/storage";
import { Session } from "./app/session";
import { GameScene, deps } from "./render/scene";
import { UI } from "./ui/ui";
import { runAcceptance } from "./tests/selftest";
import { World } from "./sim/world";
import { MemoryAdapter } from "./persist/storage";
import { SaveManager } from "./persist/save";
import { genChunk } from "./sim/worldgen";

async function boot(): Promise<void> {
  const host = document.getElementById("game")!;
  // wait until the frame has a real size (it can start at 0×0)
  await new Promise<void>((res) => {
    const ok = () => host.clientWidth >= 2 && host.clientHeight >= 2;
    if (ok()) return res();
    const ro = new ResizeObserver(() => { if (ok()) { ro.disconnect(); res(); } });
    ro.observe(host);
  });
  const session = new Session({ adapter: new LocalAdapter(), playerId: "local", displayName: "Local player", guest: true }); // replaced once the account is known
  const input = new Input();
  deps.session = session;
  deps.input = input;
  const game = new Phaser.Game({
    type: Phaser.AUTO, parent: host, backgroundColor: "#0a1330",
    scale: { mode: Phaser.Scale.RESIZE, width: host.clientWidth, height: host.clientHeight },
    render: { pixelArt: true, antialias: false, roundPixels: true },
    input: { activePointers: 3, touch: { capture: false } },
    scene: [GameScene],
  });
  const fit = game.scale.getParentBounds.bind(game.scale);
  game.scale.getParentBounds = () => { const r = game.scale.parent?.getBoundingClientRect(); return !!r && r.width > 0 && r.height > 0 && fit(); };
  const stats = () => {
    const sc = game.scene.getScene("game") as GameScene | null;
    return sc ? sc.stats : { fps: 0, views: 0, zoom: 0 };
  };
  const ui = new UI(session, input, stats);
  ui.setLoading("Connecting to your account…");
  session.setPlatform(await initPlatform());
  await ui.showTitle();
  // handles for the browser test harness
  (window as unknown as Record<string, unknown>)["__DIM__"] = {
    session, ui, game, World, genChunk, MemoryAdapter, SaveManager, runTests: (o?: { only?: string; stressActions?: number }) => runAcceptance(o),
    snapshot: () => ({ fp: session.world?.ledger.fingerprint(), mods: session.world?.modsFingerprint(), pos: session.pos, inv: session.world ? session.world.invMass(session.charId) : 0, sessionId: session.sm.session }),
  };
}
void boot();
