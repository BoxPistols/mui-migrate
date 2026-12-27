import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { DeleteDialog, type DeleteDialogProps } from './DeleteDialog';
import { Matrix } from '../Matrix';
import { deleteDialogStates } from '../fixtures';
import { describe, specs } from '../spec';

const spec = specs.deleteDialog;
const story = (key: string): Story => { const s = spec.states.find((x) => x.key === key)!; return { name: s.label, args: deleteDialogStates[key], parameters: { docs: { description: { story: describe(s) } } } }; };
type Story = StoryObj<typeof DeleteDialog>;
// 一覧では複数を同時に開く。MUIは最後に開いた1つ以外を読み上げから隠すので、置き場所を枠ごとに分け、ダイアログ自身も隠さないよう指定する
function FramedDialog(props: DeleteDialogProps) {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  return (
    <div ref={setContainer} style={{ height: '100%' }}>
      {container && <DeleteDialog {...props} dialogProps={{ container, 'aria-hidden': false, disableEnforceFocus: true, disableAutoFocus: true, disableRestoreFocus: true, disableScrollLock: true, transitionDuration: 0 }} />}
    </div>
  );
}

export default {
  title: '画面の型/確認ダイアログ', id: 'pattern-delete-dialog', component: DeleteDialog, tags: ['autodocs'],
  parameters: { docs: { description: { component: spec.use }, story: { inline: false, height: '560px' } } },
} satisfies Meta<typeof DeleteDialog>;

export const Matrix_: StoryObj = { name: '状態の一覧', tags: ['!autodocs'], render: () => <Matrix spec={spec} frameHeight={560} render={(k) => <FramedDialog {...deleteDialogStates[k]} />} /> };
export const Default = story('default');
export const Loading = story('loading');
export const Empty = story('empty');
export const Error = story('error');
export const Overflow = story('overflow');
