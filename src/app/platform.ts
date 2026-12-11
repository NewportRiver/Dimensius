// Where the game meets the host page: account identity and the save service (Tesana today).
import { LocalAdapter, StorageAdapter, TesanaAdapter } from "../persist/storage";

export interface Platform { adapter: StorageAdapter; playerId: string; displayName: string; guest: boolean }

interface TesanaClient {
  db: ConstructorParameters<typeof TesanaAdapter>[0];
  player?: { me?: () => { id?: string; displayName?: string }; isGuest?: () => boolean };
}

export async function initPlatform(): Promise<Platform> {
  const w = window as unknown as { __TESANA_READY__?: Promise<TesanaClient> };
  if (w.__TESANA_READY__) {
    try {
      const client = await Promise.race([w.__TESANA_READY__, new Promise<null>((r) => setTimeout(() => r(null), 6000))]);
      if (client && client.db) {
        const me = client.player?.me?.() ?? {};
        return { adapter: new TesanaAdapter(client.db), playerId: me.id ?? "guest", displayName: me.displayName ?? "Guest", guest: client.player?.isGuest?.() ?? true };
      }
    } catch { /* fall through to local */ }
  }
  return { adapter: new LocalAdapter(), playerId: "local", displayName: "Local player", guest: true };
}
