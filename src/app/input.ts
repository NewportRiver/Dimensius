// Keyboard, on-screen stick and device detection. Keys and mouse keep working while the touch layer is shown.
export class Input {
  keys = new Set<string>();
  stick = { x: 0, y: 0 };
  touchUI = false;
  private stickId: number | null = null; // pointer ids can be negative on iOS: never test id >= 0
  private onMode: (touch: boolean) => void = () => {};
  actHeld = false;

  constructor() {
    window.addEventListener("keydown", (e) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT" || (e.target as HTMLElement)?.tagName === "TEXTAREA") return;
      this.keys.add(e.code);
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) e.preventDefault();
    });
    window.addEventListener("keyup", (e) => this.keys.delete(e.code));
    window.addEventListener("blur", () => { this.keys.clear(); this.resetStick(); });
    const fine = window.matchMedia("(any-pointer: fine)"), coarse = window.matchMedia("(pointer: coarse)");
    this.touchUI = navigator.maxTouchPoints > 0 && coarse.matches && !fine.matches;
    window.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch" || e.pointerType === "pen") this.setMode(true);
      else if (e.pointerType === "mouse" && fine.matches) this.setMode(false);
    }, true);
  }
  setMode(t: boolean): void { if (t !== this.touchUI) { this.touchUI = t; this.onMode(t); } }
  onModeChange(fn: (t: boolean) => void): void { this.onMode = fn; fn(this.touchUI); }

  bindStick(zone: HTMLElement, knob: HTMLElement): void {
    const R = 48;
    const update = (e: PointerEvent) => {
      const r = zone.getBoundingClientRect();
      let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy);
      if (d > R) { dx = (dx / d) * R; dy = (dy / d) * R; }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      const m = Math.hypot(dx, dy) / R;
      this.stick = m < 0.18 ? { x: 0, y: 0 } : { x: dx / R, y: dy / R };
    };
    zone.addEventListener("pointerdown", (e) => {
      if (this.stickId !== null) return;
      this.stickId = e.pointerId;
      try { zone.setPointerCapture(e.pointerId); } catch { /* synthetic or already-ended pointer */ }
      update(e);
      e.preventDefault();
    });
    zone.addEventListener("pointermove", (e) => { if (e.pointerId === this.stickId) update(e); });
    const end = (e: PointerEvent) => { if (e.pointerId === this.stickId) { this.resetStick(); knob.style.transform = "translate(0,0)"; } };
    zone.addEventListener("pointerup", end);
    zone.addEventListener("pointercancel", end);
    zone.addEventListener("lostpointercapture", end);
  }
  resetStick(): void { this.stickId = null; this.stick = { x: 0, y: 0 }; }

  /** Movement vector from keys (priority) or the on-screen stick. */
  move(): { x: number; y: number } {
    let x = 0, y = 0;
    if (this.keys.has("ArrowLeft") || this.keys.has("KeyA")) x -= 1;
    if (this.keys.has("ArrowRight") || this.keys.has("KeyD")) x += 1;
    if (this.keys.has("ArrowUp") || this.keys.has("KeyW")) y -= 1;
    if (this.keys.has("ArrowDown") || this.keys.has("KeyS")) y += 1;
    if (x || y) { const m = Math.hypot(x, y); return { x: x / m, y: y / m }; }
    return this.stick;
  }
}
