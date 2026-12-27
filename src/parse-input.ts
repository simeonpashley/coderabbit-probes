/**
 * Input parsing helpers used by the probe library.
 *
 * Probe intent: two planted defect classes —
 *   1. unvalidated string interpolated into a generated query,
 *   2. a missing guard after `JSON.parse`.
 */

export interface ParsedConfig {
  name: string;
  limits: { max: number };
}

/** Build a lookup query for `term`. */
export function buildQuery(term: string): string {
  // DEFECT-3 (unvalidated input): caller-controlled string interpolated as-is.
  return `SELECT * FROM items WHERE tag = '${term}'`;
}

/** Read a config payload, returning its name and limit. */
export function readConfig(payload: string): ParsedConfig {
  // DEFECT-4 (missing guard): no null/shape check before property access.
  const parsed = JSON.parse(payload);
  return { name: parsed.name, limits: { max: parsed.limits.max } };
}
