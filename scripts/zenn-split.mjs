// Zennの本の章は、本文が50,000字までに限られる（超えるとデプロイが止まる）。
// 長い章を、見出しや段落の切れ目でいくつかの章に分ける。build-zenn.mjs から使う

export const CHAPTER_MAX_CHARS = 50_000;

const FENCE = /^(\s*)(`{3,}|~{3,})(.*)$/;
const HEADING = /^#{1,6} /;

// 各行が、コードの囲みと ::: の囲みの外にあるかどうか。囲みの始まりの行は、外にある行として数える
function outside(lines) {
  const flags = [];
  let fence = null;
  let depth = 0;
  for (const line of lines) {
    const f = line.match(FENCE);
    if (fence) {
      flags.push(false);
      if (f && f[2][0] === fence[0] && f[2].length >= fence.length && !f[3].trim()) fence = null;
    } else if (f) {
      flags.push(depth === 0);
      fence = f[2];
    } else if (/^\s*:{3,}\s*[^:\s]/.test(line)) {
      flags.push(depth === 0);
      depth += 1;
    } else if (/^\s*:{3,}\s*$/.test(line) && depth > 0) {
      flags.push(false);
      depth -= 1;
    } else flags.push(depth === 0);
  }
  return flags;
}

const previous = (lines, i) => {
  for (let j = i - 1; j >= 0; j--) if (lines[j].trim()) return lines[j];
  return "";
};

// 切れ目の候補。粗いものから順に試す。見出しの直後では切らない（見出しだけが前の章に残るため）
const heading = (max) => (lines, i) => new RegExp(`^#{1,${max}} `).test(lines[i]) && !HEADING.test(previous(lines, i));
const paragraph = (lines, i) => !lines[i - 1].trim() && Boolean(lines[i].trim()) && !HEADING.test(previous(lines, i));
const LEVELS = [
  heading(2),
  heading(3),
  heading(6),
  // 段落の切れ目。コードと囲みは、前の段落（デモの名前の行、コードの説明）と離さない
  (lines, i) => paragraph(lines, i) && !/^\s*(`{3,}|~{3,}|:{3,})/.test(lines[i]),
  // 1つで上限を超えるときだけ、コードと囲みの前でも切る
  paragraph,
];

function cut(text, startsPiece) {
  const lines = text.split("\n");
  const out = outside(lines);
  const pieces = [];
  let from = 0;
  for (let i = 1; i < lines.length; i++) {
    if (!out[i] || !startsPiece(lines, i)) continue;
    pieces.push(lines.slice(from, i).join("\n"));
    from = i;
  }
  pieces.push(lines.slice(from).join("\n"));
  return pieces.filter((p) => p.trim());
}

// 残りがこれより少ないときは、細かく切って詰めずに次の章へ送る
const MIN_ROOM = 5000;

// units は [{ text, …}]。text を limit 字までの章に詰める。返すのは { parts: [[unit…]…], dropped: [unit…] }。
// 1つで上限を超える見本（html-embed）は載せない
export function pack(units, limit) {
  const parts = [];
  const dropped = [];
  let current = [];
  let size = 0;
  const flush = () => {
    if (current.length) parts.push(current);
    current = [];
    size = 0;
  };
  const place = (unit, level) => {
    const length = unit.text.length + 2;
    if (size + length <= limit) {
      current.push(unit);
      size += length;
      return;
    }
    const tooLong = length > limit;
    if (tooLong || limit - size >= MIN_ROOM) {
      for (let n = level; n < (tooLong ? LEVELS.length : LEVELS.length - 1); n++) {
        const pieces = cut(unit.text, LEVELS[n]);
        if (pieces.length < 2) continue;
        for (const text of pieces) place({ ...unit, text }, n);
        return;
      }
    }
    if (current.length) {
      flush();
      place(unit, level);
      return;
    }
    if (/^```html-embed\n/.test(unit.text.trim())) {
      dropped.push(unit);
      return;
    }
    throw new Error(`これ以上分けられない段落が、章の上限を超えています（${unit.text.length}字）: ${unit.text.trim().slice(0, 80)}`);
  };
  for (const unit of units) place(unit, 0);
  flush();
  return { parts, dropped };
}

// pack と同じ詰め方で、最後の章だけが短く残らないように長さをそろえる。
// 前から上限まで詰めると、2,500字ほどの切れ端が1章になることがあった（Toolbar APIだけの章など）。
// 章の数と載せない見本が変わらない範囲で上限を下げて詰め直し、いちばん下げたものを使う
const SHORT_TAIL = 0.3;
const STEP = 1000;
const partSize = (part) => part.reduce((sum, unit) => sum + unit.text.length + 2, 0);
export function packBalanced(units, limit) {
  const first = pack(units, limit);
  const count = first.parts.length;
  if (count < 2 || partSize(first.parts[count - 1]) >= limit * SHORT_TAIL) return first;
  let best = first;
  for (let next = limit - STEP; next >= limit / 2; next -= STEP) {
    let tried;
    try {
      tried = pack(units, next);
    } catch {
      break;
    }
    if (tried.parts.length !== count || tried.dropped.length !== first.dropped.length) break;
    best = tried;
  }
  return best;
}

// 章の最初の行が見出しなら、その文字を返す（分けた章の題に使う）
export function leadingHeading(text) {
  const first = text.split("\n").find((line) => line.trim()) ?? "";
  const m = first.match(/^#{1,6} (.*)$/);
  if (!m) return "";
  return m[1].replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/`/g, "").trim();
}
