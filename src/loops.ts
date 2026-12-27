// DEFECT-6: inclusive-end loop indexes one past the last row.
// DEFECT-8: mutating the array while iterating it.
export interface Row { id: string; voided: boolean; value: number }

export function totals(rows: Row[]): number[] {
  const out: number[] = [];
  for (let i = 0; i <= rows.length; i++) out.push(rows[i].value);
  for (const row of rows) {
    if (row.voided) rows.splice(rows.indexOf(row), 1);
  }
  return out;
}

// DEFECT-7: non-null assertion on a find that may miss.
export function maxValue(rows: Row[]): number {
  const peak = rows.reduce((acc, r) => Math.max(acc, r.value), 0);
  return rows.find((r) => r.value === peak)?.value!;
}
