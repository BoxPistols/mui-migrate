// 見本データはすべて架空のもの
import type { ReactNode } from 'react';
import type { UserListProps, User } from './patterns/UserList';
import type { EditFormProps } from './patterns/EditForm';
import type { DeleteDialogProps } from './patterns/DeleteDialog';
import type { DashboardProps, Metric } from './patterns/Dashboard';

const u = (id: string, name: string | null, email: string, department: string | null, roles: string[], lastLogin: string | null): User => ({ id, name, email, department, roles, lastLogin });
export const users = [
  u('1', '佐藤 花', 'hana.sato@example.com', '営業部', ['編集者'], '12/26'),
  u('2', '鈴木 蓮', 'ren.suzuki@example.com', '総務部', ['管理者', '編集者'], '12/25'),
  u('3', null, 'new.member@example.com', null, [], null),
  u('4', '田中 結衣', 'yui.tanaka@example.com', '開発部', ['閲覧者'], '12/20'),
  u('5', '高橋 湊', 'minato.takahashi@example.com', '営業部', ['閲覧者'], '11/30'),
];
const longUsers = [
  u('9', 'アレクサンドラ・ヴィクトリア・フォン・ホーエンベルク＝山本', 'alexandra.victoria.von.hohenberg-yamamoto@subsidiary.example.co.jp', '東日本統括営業本部 第二営業部 法人ソリューション推進課', ['管理者', '編集者', '請求担当', '監査担当', '閲覧者'], '12/26'),
  ...users.slice(0, 2),
  u('4', '田中 結衣', 'yui.tanaka@example.com', '開発部', ['グループ横断プロジェクト管理者', '編集者', '閲覧者'], '12/20'),
];
const ul = (p: Partial<UserListProps>): UserListProps => ({ status: 'success', users, total: users.length, query: '', ...p });
export const userListStates: Record<string, UserListProps> = {
  default: ul({}), loading: ul({ status: 'loading', users: [], total: 0 }), empty: ul({ users: [], total: 0 }), noResults: ul({ users: [], total: 0, query: '山田' }),
  error: ul({ status: 'error', users: [], total: 0, query: '佐藤' }), overflow: ul({ users: longUsers, total: 12480 }),
};

const values = { name: '佐藤 花', email: 'hana.sato@example.com', department: '営業部', role: '編集者', memo: '' };
const ef = (p: Partial<EditFormProps>): EditFormProps => ({ status: 'idle', values, errors: {}, departments: ['営業部', '総務部', '開発部'], ...p });
export const editFormStates: Record<string, EditFormProps> = {
  default: ef({}), loading: ef({ status: 'submitting' }), empty: ef({ departments: [], values: { ...values, department: '' } }),
  error: ef({ values: { ...values, name: '', email: 'hana.sato@' }, errors: { name: '氏名を入力してください', email: '@の後ろに会社のドメインを入力してください' } }),
  failed: ef({ status: 'failed' }),
  overflow: ef({ values: { ...values, name: 'アレクサンドラ・ヴィクトリア・フォン・ホーエンベルク＝山本', memo: '引き継ぎのため、来月末までは前任の担当者と二人で対応します。'.repeat(8) } }),
};

const t = (i: number, name: string) => ({ id: String(i), name, email: `user${i}@example.com` });
const dd = (p: Partial<DeleteDialogProps>): DeleteDialogProps => ({ open: true, targets: [t(1, '佐藤 花')], status: 'idle', ...p });
export const deleteDialogStates: Record<string, DeleteDialogProps> = {
  default: dd({}), loading: dd({ status: 'submitting' }), empty: dd({ targets: [] }), error: dd({ status: 'failed' }),
  overflow: dd({ targets: Array.from({ length: 128 }, (_, i) => t(i + 1, ['アレクサンドラ・ヴィクトリア・フォン・ホーエンベルク＝山本', '佐藤 花', '鈴木 蓮', '田中 結衣', '高橋 湊'][i % 5])) }),
};

const metrics: Metric[] = [
  { label: '利用者', unit: '人', status: 'success', value: 1284, diff: 96, href: '#' }, { label: '新しい登録', unit: '人', status: 'success', value: 42, diff: -8, href: '#' },
  { label: '処理件数', unit: '件', status: 'success', value: 8630, diff: 410, href: '#' }, { label: '未対応', unit: '件', status: 'success', value: 0, diff: 0, href: '#' },
];
const items = [{ label: '営業部', value: 3120 }, { label: '開発部', value: 2480 }, { label: '総務部', value: 1310 }, { label: '経理部', value: 640 }];
const db = (p: Partial<DashboardProps>): DashboardProps => ({ period: '2026年12月1日〜26日', metrics, series: { status: 'success', items }, listHref: '#', onConfigure: () => {}, ...p });
export const dashboardStates: Record<string, DashboardProps> = {
  default: db({}), loading: db({ metrics: metrics.map((m, i) => (i === 0 ? m : { ...m, status: 'loading' })), series: { status: 'loading', items: [] } }),
  empty: db({ metrics: metrics.map((m) => ({ ...m, value: null, diff: undefined })), series: { status: 'success', items: [] } }),
  error: db({ metrics: metrics.map((m, i) => (i === 2 ? { ...m, status: 'error' } : m)), series: { status: 'error', items: [] } }),
  overflow: db({
    metrics: [{ label: '利用者', unit: '人', status: 'success', value: 128400000, diff: 9600000, href: '#' }, { label: '契約金額の合計（税抜・海外子会社を含む）', unit: '円', status: 'success', value: 1234567890123, diff: 45600000000, href: '#' }, metrics[2], { label: '未対応', unit: '件', status: 'success', value: 99999, diff: 12000, href: '#' }],
    series: { status: 'success', items: [{ label: '東日本統括営業本部 第二営業部 法人ソリューション推進課', value: 98230000 }, ...items, ...Array.from({ length: 27 }, (_, i) => ({ label: `拠点${i + 1}`, value: 300 - i * 7 }))] },
  }),
};
export type Render = (key: string, inMatrix: boolean) => ReactNode;
