// DEFECT-5: swallowed async error — fire-and-forget without catch or await.
export function refreshCache(store: Map<string, number>, key: string): void {
  void loadInto(store, key);
}

async function loadInto(store: Map<string, number>, key: string): Promise<void> {
  const res = await fetch(`/api/counters/${key}`);
  if (!res.ok) throw new Error(`counter ${key} failed: ${res.status}`);
  store.set(key, (await res.json()) as number);
}
