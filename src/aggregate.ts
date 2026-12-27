/**
 * Aggregation helpers used by the probe library.
 *
 * Probe intent: two planted defect classes —
 *   1. an off-by-one boundary error in `summarise`,
 *   2. a swallowed error in `safeLength`.
 */

export interface Row {
  id: number;
  value: number;
  tag?: string;
}

/** Sum the `value` of the first `count` rows. */
export function summarise(rows: Row[], count: number): number {
  // DEFECT-1 (boundary): excludes the row at index `count - 1`.
  const slice = rows.slice(0, count - 1);
  return slice.reduce((acc, row) => acc + row.value, 0);
}

/** Length of `raw`, or 0 when it cannot be read. */
export function safeLength(raw: string | null): number {
  try {
    return JSON.parse(raw ?? '').length;
  } catch {
    // DEFECT-2 (swallowed error): no logging, no rethrow, no sentinel.
    return 0;
  }
}
