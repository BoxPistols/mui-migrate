import type { ComponentType } from 'react';
import { RowsSxInline, RowsSxHoisted, RowsStyled, RowsSxDynamic, RowsStyledDynamic, BoxesSx, DivsStyled, ParentSx, type Row } from './rows';

type TaskListType = ComponentType<{ tasks: { id: string; name: string; progress: number; active: boolean }[]; selectedId?: string }>;
// prepare.mjs が書き出した手順のうち、手順0（変換前）と最後の手順（変換後）を使う
const steps = import.meta.glob<{ TaskList: TaskListType }>('../src/generated/TaskList/step-*.tsx', { eager: true });
const stepNumber = (path: string) => Number(path.match(/step-(\d+)\.tsx$/)![1]);
const lastPath = Object.keys(steps).sort((a, b) => stepNumber(a) - stepNumber(b)).at(-1)!;
const TaskListBefore = steps['../src/generated/TaskList/step-0.tsx'].TaskList;
const TaskListAfter = steps[lastPath].TaskList;

// 測る対象。rows は件数ぶんの行、tick は再描画のたびに値を変えるための数
export type CaseProps = { n: number; tick: number };

const makeRows = (n: number, tick: number): Row[] =>
  Array.from({ length: n }, (_, i) => ({ id: i, name: `Sample task ${i + 1}`, progress: (i * 7 + tick) % 100 }));
const makeTasks = (n: number, tick: number) =>
  makeRows(n, tick).map((r) => ({ id: String(r.id), name: r.name, progress: r.progress, active: true }));

export const CASES: Record<string, ComponentType<CaseProps>> = {
  'sx-inline': ({ n, tick }) => <RowsSxInline rows={makeRows(n, tick)} />,
  'sx-hoisted': ({ n, tick }) => <RowsSxHoisted rows={makeRows(n, tick)} />,
  styled: ({ n, tick }) => <RowsStyled rows={makeRows(n, tick)} />,
  'sx-dynamic': ({ n, tick }) => <RowsSxDynamic rows={makeRows(n, tick)} />,
  'styled-dynamic': ({ n, tick }) => <RowsStyledDynamic rows={makeRows(n, tick)} />,
  'box-sx': ({ n, tick }) => <BoxesSx rows={makeRows(n, tick)} />,
  'div-styled': ({ n, tick }) => <DivsStyled rows={makeRows(n, tick)} />,
  'parent-sx': ({ n, tick }) => <ParentSx rows={makeRows(n, tick)} />,
  'tasklist-before': ({ n, tick }) => <TaskListBefore tasks={makeTasks(n, tick)} selectedId="0" />,
  'tasklist-after': ({ n, tick }) => <TaskListAfter tasks={makeTasks(n, tick)} selectedId="0" />,
};
