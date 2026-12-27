export type Item = { label: string; value: number };
export const MAX_SERIES = 5;

const UNITS = [[1e4, '万', 0], [1e8, '億', 1], [1e12, '兆', 1]] as const;

/** 100万以上は万・億・兆に丸める。丸めて1万に届く値（99,999,999など）は、次の単位で書く */
export function compact(v: number): string {
  if (Math.abs(v) < 1e6) return v.toLocaleString('ja-JP');
  const fit = UNITS.find(([size, , digits]) => Number(Math.abs(v / size).toFixed(digits)) < 10000) ?? UNITS[2];
  const [size, unit, digits] = fit;
  const text = Math.abs(v / size).toLocaleString('ja-JP', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  return `${v < 0 ? '−' : ''}${text}${unit}`;
}

/** 多い順に5件まで出し、残りを1行にまとめる。まとめた行はrestで見分ける（名前では見分けない） */
export function topItems(items: Item[]): (Item & { rest: boolean })[] {
  const sorted = [...items].sort((a, b) => b.value - a.value).map((x) => ({ ...x, rest: false }));
  if (sorted.length <= MAX_SERIES) return sorted;
  const others = sorted.slice(MAX_SERIES);
  return [...sorted.slice(0, MAX_SERIES), { label: `その他 ${others.length}件`, value: others.reduce((t, x) => t + x.value, 0), rest: true }];
}
