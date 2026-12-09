// 画面の表示言語。変換ページ（web/src/i18n.js）と同じキーに保存し、どちらのページで選んでも揃うようにする
import { useSyncExternalStore } from 'react';

export type Lang = 'ja' | 'en';
const LANG_KEY = 'mui-migrate:lang';

// 保存した選択 → URLの ?lang= → ブラウザの言語の順に決める。日本語以外のブラウザは英語にする
function detectLang(): Lang {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'ja' || q === 'en') return q;
  try {
    const v = localStorage.getItem(LANG_KEY);
    if (v === 'ja' || v === 'en') return v;
  } catch {
    // 保存が使えない環境では、ブラウザの言語で決める
  }
  return navigator.language.toLowerCase().startsWith('ja') ? 'ja' : 'en';
}

let current: Lang = detectLang();
const listeners = new Set<() => void>();

export const getLang = () => current;

export function setLang(lang: Lang) {
  current = lang;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // 保存できなくても、今の表示は切り替える
  }
  listeners.forEach((fn) => fn());
}

export function useLang(): Lang {
  return useSyncExternalStore((fn) => {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }, getLang);
}

/** 日本語と英語の文言から、今の言語のものを返す */
export const t = (ja: string, en: string) => (current === 'en' ? en : ja);

/** 数と日時の書式に使うロケール */
export const locale = () => (current === 'en' ? 'en-US' : 'ja-JP');
