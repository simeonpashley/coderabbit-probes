/**
 * Formatting helpers — clean control module.
 *
 * Probe intent: expected to draw no (or purely stylistic) findings, so that
 * source-line provenance and false-positive behaviour can be observed against
 * defect-bearing modules in the same pull request.
 */

export function titleCase(input: string): string {
  return input
    .split(' ')
    .filter((word) => word.length > 0)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ');
}

export function padLeft(value: number, width: number): string {
  return String(value).padStart(width, '0');
}
