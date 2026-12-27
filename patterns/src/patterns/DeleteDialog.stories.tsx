import type { Meta, StoryObj } from '@storybook/react-vite';
import { DeleteDialog } from './DeleteDialog';
import { Matrix } from '../Matrix';
import { deleteDialogStates } from '../fixtures';
import { describe, specs } from '../spec';

const spec = specs.deleteDialog;
const story = (key: string): Story => { const s = spec.states.find((x) => x.key === key)!; return { name: s.label, args: deleteDialogStates[key], parameters: { docs: { description: { story: describe(s) } } } }; };
type Story = StoryObj<typeof DeleteDialog>;
export default {
  title: '画面の型/確認ダイアログ', id: 'pattern-delete-dialog', component: DeleteDialog, tags: ['autodocs'],
  parameters: { docs: { description: { component: spec.use }, story: { inline: false, height: '560px' } } },
} satisfies Meta<typeof DeleteDialog>;

export const Matrix_: StoryObj = { name: '状態の一覧', tags: ['!autodocs'], render: () => <Matrix spec={spec} frameHeight={560} render={(k) => <DeleteDialog {...deleteDialogStates[k]} dialogProps={{ disablePortal: true, disableEnforceFocus: true, disableAutoFocus: true, disableRestoreFocus: true, disableScrollLock: true, transitionDuration: 0 }} />} /> };
export const Default = story('default');
export const Loading = story('loading');
export const Empty = story('empty');
export const Error = story('error');
export const Overflow = story('overflow');
