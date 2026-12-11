// DIM-TES-001 — storage interface. The simulation and the save format know only this interface, so the
// cloud (Tesana today, an independent authoritative backend later) can be swapped without touching either.
export interface Versioned { value: unknown; version: number }
export interface SetOpts { ifVersion?: number }
export interface StorageAdapter {
  readonly name: string;
  readonly supportsVersions: boolean;
  getV(key: string): Promise<Versioned>;
  set(key: string, value: unknown, opts?: SetOpts): Promise<{ offline?: boolean }>;
}
export class VersionConflict extends Error { code = "version_conflict"; constructor() { super("version_conflict"); } }

/** In-memory adapter: used by the self-tests and as the last-resort fallback. Behaves like a versioned cloud store. */
export class MemoryAdapter implements StorageAdapter {
  readonly name = "memory";
  readonly supportsVersions = true;
  data = new Map<string, { value: unknown; version: number }>();
  writes = 0;
  failAfterWrites = -1; // fault injection: throw once this many writes have happened (-1 = never)
  async getV(key: string): Promise<Versioned> {
    const e = this.data.get(key);
    return e ? { value: structuredClone(e.value), version: e.version } : { value: null, version: 0 };
  }
  async set(key: string, value: unknown, opts?: SetOpts): Promise<{ offline?: boolean }> {
    if (this.failAfterWrites >= 0 && this.writes >= this.failAfterWrites) throw new Error("storage interrupted");
    const cur = this.data.get(key);
    if (opts?.ifVersion !== undefined && (cur?.version ?? 0) !== opts.ifVersion) throw new VersionConflict();
    this.writes++;
    this.data.set(key, { value: structuredClone(value), version: (cur?.version ?? 0) + 1 });
    return {};
  }
}

/** Browser fallback when the Tesana play SDK is not on the page (plain local testing). */
export class LocalAdapter implements StorageAdapter {
  readonly name = "local";
  readonly supportsVersions = true;
  async getV(key: string): Promise<Versioned> {
    try {
      const raw = localStorage.getItem("dim:" + key);
      if (!raw) return { value: null, version: 0 };
      const o = JSON.parse(raw) as { v: number; value: unknown };
      return { value: o.value, version: o.v };
    } catch { return { value: null, version: 0 }; }
  }
  async set(key: string, value: unknown, opts?: SetOpts): Promise<{ offline?: boolean }> {
    const cur = await this.getV(key);
    if (opts?.ifVersion !== undefined && cur.version !== opts.ifVersion) throw new VersionConflict();
    localStorage.setItem("dim:" + key, JSON.stringify({ v: cur.version + 1, value }));
    return {};
  }
}

interface TesanaDb {
  get(key: string, o?: { withVersion?: boolean }): Promise<unknown>;
  set(key: string, v: unknown, o?: { ifVersion?: number }): Promise<unknown>;
  capabilities?: { versions?: boolean };
}
/** The Tesana cloud save (account-based; keeps its own local copy for offline use). */
export class TesanaAdapter implements StorageAdapter {
  readonly name = "tesana-cloud";
  readonly supportsVersions: boolean;
  constructor(private db: TesanaDb) { this.supportsVersions = !!db.capabilities?.versions; }
  async getV(key: string): Promise<Versioned> {
    if (this.supportsVersions) {
      const r = (await this.db.get(key, { withVersion: true })) as { value: unknown; version: number } | null;
      return r ? { value: r.value ?? null, version: r.version ?? 0 } : { value: null, version: 0 };
    }
    const v = await this.db.get(key);
    return { value: v ?? null, version: 0 };
  }
  async set(key: string, value: unknown, opts?: SetOpts): Promise<{ offline?: boolean }> {
    try {
      if (this.supportsVersions && opts?.ifVersion !== undefined) await this.db.set(key, value, { ifVersion: opts.ifVersion });
      else await this.db.set(key, value);
      return {};
    } catch (e) {
      const code = (e as { code?: string }).code;
      if (code === "version_conflict") throw new VersionConflict();
      if (code === "offline") return { offline: true }; // kept on this device; uploads later
      throw e;
    }
  }
}
