import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { EditForm } from './EditForm';
import { Matrix } from '../Matrix';
import { editFormStates } from '../fixtures';
import { describe, specs } from '../spec';

const spec = specs.editForm;
const story = (key: string): Story => { const s = spec.states.find((x) => x.key === key)!; return { name: s.label, args: editFormStates[key], parameters: { docs: { description: { story: describe(s) } } } }; };
type Story = StoryObj<typeof EditForm>;
export default {
  title: '画面の型/編集フォーム', id: 'pattern-edit-form', component: EditForm, tags: ['autodocs'],
  render: (args) => { const [values, setValues] = useState(args.values); return <EditForm {...args} values={values} onChange={(k, v) => setValues((s) => ({ ...s, [k]: v }))} />; },
  parameters: { docs: { description: { component: spec.use } } },
} satisfies Meta<typeof EditForm>;

export const Matrix_: StoryObj = { name: '状態の一覧', tags: ['!autodocs'], render: () => <Matrix spec={spec} render={(k) => <EditForm {...editFormStates[k]} />} /> };
export const Default = story('default');
export const Loading = story('loading');
export const Empty = story('empty');
export const Error = story('error');
export const Failed = story('failed');
export const Overflow = story('overflow');
