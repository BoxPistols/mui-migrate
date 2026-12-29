import type { Meta, StoryObj } from '@storybook/react-vite';
import { Guide } from './Guide';
export default { title: 'はじめに/どの面で見せるか', id: 'guide-surface', component: Guide } satisfies Meta<typeof Guide>;
export const Surface: StoryObj<typeof Guide> = { name: '使い分け' };
