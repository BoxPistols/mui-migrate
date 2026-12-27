import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { UserList } from './UserList';
import { Matrix } from '../Matrix';
import { userListStates } from '../fixtures';
import { describe, specs } from '../spec';

const spec = specs.userList;
const story = (key: string): Story => { const s = spec.states.find((x) => x.key === key)!; return { name: s.label, args: userListStates[key], parameters: { docs: { description: { story: describe(s) } } } }; };
type Story = StoryObj<typeof UserList>;
export default {
  title: '画面の型/ユーザー一覧', id: 'pattern-user-list', component: UserList, tags: ['autodocs'],
  render: (args) => { const [query, setQuery] = useState(args.query); const users = args.status === 'success' ? args.users.filter((x) => (x.name ?? '').includes(query) || x.email.includes(query)) : args.users; return <UserList {...args} query={query} users={users} total={query && args.status === 'success' ? users.length : args.total} onQueryChange={setQuery} />; },
  parameters: { docs: { description: { component: spec.use } } },
} satisfies Meta<typeof UserList>;

export const Matrix_: StoryObj = { name: '状態の一覧', tags: ['!autodocs'], render: () => <Matrix spec={spec} render={(k) => <UserList {...userListStates[k]} />} /> };
export const Default = story('default');
export const Loading = story('loading');
export const Empty = story('empty');
export const NoResults = story('noResults');
export const Error = story('error');
export const Overflow = story('overflow');
