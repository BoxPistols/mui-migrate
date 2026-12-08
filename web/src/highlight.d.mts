// 検査の画面（TypeScript）から読み込むときの型
export type TsxSegment = { text: string; cls: string };
export function highlightTsx(code: string): TsxSegment[][];
