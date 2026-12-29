import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tokens } from './Tokens';
export default { title: 'はじめに/デザイントークン', id: 'guide-tokens', component: Tokens } satisfies Meta<typeof Tokens>;
export const All: StoryObj<typeof Tokens> = { name: '一覧' };
