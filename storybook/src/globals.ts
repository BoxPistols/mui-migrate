// ツールバーで選んだ値（言語、配色、テーマ）を、ストーリーの外（Docsの本文）からも読めるようにする。
// ストーリーはdecoratorのcontext.globalsで値を受け取れるが、Docsのページの部品は受け取れない。
// そこで、プレビューのチャンネルに流れるSET_GLOBALSとGLOBALS_UPDATEDを聞いて、値を持っておく
import { useSyncExternalStore } from "react";
import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events";
import { addons } from "storybook/preview-api";

export type Locale = "ja" | "en";
export type Scheme = "light" | "dark";
export type ThemeName = "default" | "reset";
export type RefGlobals = { locale: Locale; scheme: Scheme; theme: ThemeName };

export const DEFAULT_GLOBALS: RefGlobals = { locale: "ja", scheme: "light", theme: "default" };

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

export function normalizeGlobals(input: unknown): RefGlobals {
  const g = isRecord(input) ? input : {};
  return {
    locale: g.locale === "en" ? "en" : "ja",
    scheme: g.scheme === "dark" ? "dark" : "light",
    theme: g.theme === "reset" ? "reset" : "default",
  };
}

// 最初の値は、プレビューが持っている値から読む（このファイルが読まれる前にSET_GLOBALSが流れていることがある）
function initialGlobals(): RefGlobals {
  const preview: unknown = Reflect.get(globalThis, "__STORYBOOK_PREVIEW__");
  const store = isRecord(preview) ? preview.storyStoreValue : undefined;
  const userGlobals = isRecord(store) ? store.userGlobals : undefined;
  const get = isRecord(userGlobals) ? userGlobals.get : undefined;
  if (typeof get === "function") return normalizeGlobals(get.call(userGlobals));
  return DEFAULT_GLOBALS;
}

let current: RefGlobals | null = null;
const listeners = new Set<() => void>();
let subscribed = false;

function set(next: RefGlobals) {
  if (current && current.locale === next.locale && current.scheme === next.scheme && current.theme === next.theme) return;
  current = next;
  for (const listener of listeners) listener();
}

function ensureSubscribed() {
  if (subscribed) return;
  subscribed = true;
  const channel = addons.getChannel();
  const onGlobals = (payload: unknown) => set(normalizeGlobals(isRecord(payload) ? payload.globals : undefined));
  channel.on(SET_GLOBALS, onGlobals);
  channel.on(GLOBALS_UPDATED, onGlobals);
}

function snapshot(): RefGlobals {
  if (!current) current = initialGlobals();
  return current;
}

function subscribe(listener: () => void) {
  ensureSubscribed();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// decoratorからも値を入れる（ストーリーを描くときは、こちらが確かな値）
export function syncGlobals(input: unknown) {
  set(normalizeGlobals(input));
}

export function useRefGlobals(): RefGlobals {
  return useSyncExternalStore(subscribe, snapshot, () => DEFAULT_GLOBALS);
}
