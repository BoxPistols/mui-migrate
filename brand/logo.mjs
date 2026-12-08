// ロゴのマーク。角を丸めた正方形から「›」と四角を抜き、sxの書き方がひとまとまりの定義へ移ることを表す。
// 手で決める値は線の太さ・山形の高さ・角の半径の3つだけにし、残りは作図で導く。
// 寸法を個別に決めると各部の重みがずれ、16pxに縮めたときに形が崩れるため
const SIZE = 32;
const STROKE = 3.5; // 山形の腕の、線に直角な方向の太さ
const CHEVRON_HEIGHT = 14; // 山形の上端から下端まで
const RADIUS = 7; // 外枠の角

// 45度の腕は、直角方向の太さがSTROKEのとき水平方向にはSTROKE·√2の幅になる
const BAND = STROKE * Math.SQRT2;
const HALF = CHEVRON_HEIGHT / 2;
const GAP = STROKE;
// 四角の一辺は山形の高さの半分。腕の幅に揃えると、山形の面積に負けて点に見えた
const DOT = HALF;
const groupWidth = HALF + BAND + GAP + DOT;
const left = (SIZE - groupWidth) / 2;
const cy = SIZE / 2;
const tip = left + HALF + BAND; // 山形の外側の先端

const f = (n) => Number(n.toFixed(3));
const chevron = [
  [left, cy - HALF],
  [left + BAND, cy - HALF],
  [tip, cy],
  [left + BAND, cy + HALF],
  [left, cy + HALF],
  [tip - BAND, cy],
];
const square = [tip + GAP, cy - DOT / 2, DOT];

function polygon(points) {
  return `M${points.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z`;
}

function roundedSquare(size, r) {
  return `M${r} 0H${size - r}A${r} ${r} 0 0 1 ${size} ${r}V${size - r}A${r} ${r} 0 0 1 ${size - r} ${size}H${r}A${r} ${r} 0 0 1 0 ${size - r}V${r}A${r} ${r} 0 0 1 ${r} 0Z`;
}

/** 外枠から山形と四角を抜いたpath。evenoddで塗る */
export const LOGO_PATH = [
  roundedSquare(SIZE, RADIUS),
  polygon(chevron),
  `M${f(square[0])} ${f(square[1])}h${f(square[2])}v${f(square[2])}h${f(-square[2])}Z`,
].join('');

/**
 * ロゴのSVG文字列を返す。
 * fillを省くとcurrentColorで塗り、置いた場所の文字色に従う
 */
export function logoSvg({ fill = 'currentColor', size, title } = {}) {
  const sizeAttr = size ? ` width="${size}" height="${size}"` : '';
  const a11y = title ? ` role="img" aria-label="${title}"` : ' aria-hidden="true"';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}"${sizeAttr}${a11y}><path fill="${fill}" fill-rule="evenodd" d="${LOGO_PATH}"/></svg>`;
}

/** ファビコン用。タブの背景が明るくても暗くても読めるよう、画面の強調色で塗る */
export const FAVICON_SVG = logoSvg({ fill: '#3a4ee0' });
