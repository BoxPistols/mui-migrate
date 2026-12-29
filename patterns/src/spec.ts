// デザイナーとエンジニアの取り決め。画面の型ごとに「いつ出るか・何を見せるか・次に何ができるか」を1か所に書く。
// Storybookの説明はここから作る。Figmaにはその画面がそのまま写る
export type StateSpec = { key: string; label: string; when: string; show: string; next: string };
export type PatternSpec = { id: string; title: string; use: string; states: StateSpec[] };

export const specs = {
  userList: {
    id: 'user-list', title: 'ユーザー一覧（表）', use: '多数の同じ種類のものを探し、比べ、1件を選ぶ',
    states: [
      { key: 'default', label: '通常', when: "status === 'success' && users.length > 0", show: '幅900px以上は表、未満はカード。値がnullの欄は「未設定」と書く', next: '行を選んで詳細ページへ' },
      { key: 'loading', label: '読み込み中', when: "status === 'loading'", show: '表と同じ高さの仮の行。見出しと検索欄は先に出す', next: '待つ。検索は入力できる' },
      { key: 'empty', label: '0件（まだ無い）', when: "status === 'success' && total === 0 && query === ''", show: '何が並ぶ場所かと、最初の1件の作り方', next: 'ユーザーを追加' },
      { key: 'noResults', label: '0件（検索結果なし）', when: "status === 'success' && users.length === 0 && query !== ''", show: '検索した言葉をそのまま出す。追加ボタンは勧めない', next: '検索条件を消す' },
      { key: 'error', label: 'エラー', when: "status === 'error'", show: '何が起きたかと、入力が消えていないこと', next: '再読み込み' },
      { key: 'overflow', label: '過剰', when: 'total > 1000 または1項目が長い', show: '長い文字は1行で省略し、全文は詳細で見せる。役割は2つまで出し、残りは「+3」のように数で出す', next: '絞り込み、ページ送り' },
    ],
  },
  editForm: {
    id: 'edit-form', title: '編集フォーム（専用ページ）', use: '4項目以上を入力する。URLを共有する、途中で中断することがある',
    states: [
      { key: 'default', label: '通常', when: "status === 'idle'", show: '幅720px以上は2列、未満は1列。必須だけに印を付ける', next: '保存する、キャンセル' },
      { key: 'loading', label: '保存中', when: "status === 'submitting'", show: '入力値は残したまま変更だけ止める。ボタンは「保存しています」', next: '待つ。二重に送信できない' },
      { key: 'empty', label: '選択肢が0件', when: 'departments.length === 0', show: '選べない理由と、選択肢を作る場所', next: '部署を登録する' },
      { key: 'error', label: '入力エラー', when: 'Object.keys(errors).length > 0', show: '上部に件数と一覧、各項目の下に直し方', next: '一覧から該当の項目へ移動' },
      { key: 'failed', label: '保存失敗', when: "status === 'failed'", show: '保存できなかったことと、入力が残っていること', next: 'もう一度保存する' },
      { key: 'overflow', label: '過剰', when: 'memo.length > 200', show: '上限と超えた文字数。入力は途中で切らない。長い氏名は欄の中で横に送って読む（保存はできる）', next: 'メモを200文字まで減らす。それまで保存できない' },
    ],
  },
  deleteDialog: {
    id: 'delete-dialog', title: '確認ダイアログ', use: '取り消せない操作の直前に、1つだけ判断してもらう。入力や閲覧には使わない',
    states: [
      { key: 'default', label: '通常', when: 'targets.length === 1', show: '対象の名前と、消えるもの。ボタンは「はい」でなく動作を書く', next: '削除する、キャンセル' },
      { key: 'loading', label: '処理中', when: "status === 'submitting'", show: 'ボタンを「削除しています」にし、閉じられなくする', next: '待つ' },
      { key: 'empty', label: '対象が無い', when: 'targets.length === 0', show: 'ほかの人が先に削除したこと。削除ボタンは出さない', next: '一覧に戻る' },
      { key: 'error', label: 'エラー', when: "status === 'failed'", show: 'ダイアログを閉じずに理由を出す', next: 'もう一度削除する、キャンセル' },
      { key: 'overflow', label: '過剰（まとめて）', when: 'targets.length > 5', show: '件数を題名に入れ、名前は5人まで。残りは人数だけ', next: '人数を確かめて削除する' },
    ],
  },
  dashboard: {
    id: 'dashboard', title: 'ダッシュボード', use: '今の状況を短時間でつかみ、気になる所から詳細へ進む',
    states: [
      { key: 'default', label: '通常', when: '全カードがsuccess', show: '指標は4つまで。前の期間との差を必ず添える', next: 'カードの見出しから一覧へ' },
      { key: 'loading', label: '読み込み中', when: "card.status === 'loading'", show: 'カードごとに仮の表示。届いた物から出す', next: '待つ' },
      { key: 'empty', label: 'データなし（null）', when: 'value === null', show: '0と区別して「—」と書き、出ない理由を添える', next: '集計の対象を設定する' },
      { key: 'error', label: '一部エラー', when: "一部のcard.status === 'error'", show: '失敗したカードだけを差し替え、ほかは見せ続ける', next: 'そのカードだけ再読み込み' },
      { key: 'overflow', label: '過剰', when: '値が100万以上、または系列が5を超える', show: '「1.2兆円」のように丸め、正確な値は一覧で見せる。6件目以降は「その他」', next: '一覧で全件を見る' },
    ],
  },
} satisfies Record<string, PatternSpec>;

export const describe = (s: StateSpec) => `**出る条件**: \`${s.when}\`\n\n**見せるもの**: ${s.show}\n\n**次の操作**: ${s.next}`;
