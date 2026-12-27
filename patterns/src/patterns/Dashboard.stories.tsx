import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dashboard } from './Dashboard';
import { Matrix } from '../Matrix';
import { dashboardStates } from '../fixtures';
import { describe, specs } from '../spec';

const spec = specs.dashboard;
const story = (key: string): Story => { const s = spec.states.find((x) => x.key === key)!; return { name: s.label, args: dashboardStates[key], parameters: { docs: { description: { story: describe(s) } } } }; };
type Story = StoryObj<typeof Dashboard>;
export default {
  title: '画面の型/ダッシュボード', id: 'pattern-dashboard', component: Dashboard, tags: ['autodocs'],
  parameters: { docs: { description: { component: spec.use } } },
} satisfies Meta<typeof Dashboard>;

export const Matrix_: StoryObj = { name: '状態の一覧', tags: ['!autodocs'], render: () => <Matrix spec={spec} render={(k) => <Dashboard {...dashboardStates[k]} />} /> };
export const Default = story('default');
export const Loading = story('loading');
export const Empty = story('empty');
export const Error = story('error');
export const Overflow = story('overflow');
