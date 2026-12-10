---
title: "非推奨のAPIからの移行（Migrating from deprecated APIs）"
original: "Migrating from deprecated APIs"
---

# 非推奨のAPIからの移行（Migrating from deprecated APIs）

<p class="description">最近非推奨になったAPIを、破壊的変更になる前に移行する方法を説明します。</p>

:::annot
このページの要点
- 非推奨のAPIは、次のメジャーバージョンで破壊的変更になることが多いので、早めに移すと次の更新が楽になります
- Autocompleteの`renderTags` propは非推奨になり、`renderValue`に置き換わります
- `useAutocomplete`の戻り値の`getTagProps`は`getItemProps`に、`focusedTag`は`focusedItem`に置き換わります
- これらの書き換えは、`deprecations/autocomplete-props`のcodemodでまとめて行えます
:::

## 移行する理由（Why you should migrate）

メンテナーがAPIを改善していくにつれて、機能は時間とともに非推奨になります。改善されたAPIに移ると開発しやすくなるので、最新の状態を保つことが利用者自身の利益になります。非推奨のAPIは、その後のメジャーバージョンで破壊的変更になることが多いので、早く移行するほど、次のメジャーアップデートが滞りなく進みます。

## Autocomplete

次の節で説明するとおりにコードを移行するには、下の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod#autocomplete-props)を使います。

```bash
npx @mui/codemod@latest deprecations/autocomplete-props <path>
```

### renderTags prop

`renderTags` propは非推奨になりました。代わりに`renderValue`を使ってください。

```diff
 <Autocomplete
   multiple
   options={options}
-  renderTags={(value, getTagProps, ownerState) =>
-    value.map((option, index) => (
-      <Chip label={option.label} {...getTagProps({ index })} />
-    ))
-  }
+  renderValue={(value, getItemProps, ownerState) =>
+    value.map((option, index) => (
+      <Chip label={option.label} {...getItemProps({ index })} />
+    ))
+  }
 />
```

---

### useAutocompleteの非推奨のフィールド（useAutocomplete deprecated fields）

`useAutocomplete`フックの戻り値の次のフィールドは非推奨になりました。

- `getTagProps` → `getItemProps`を使ってください
- `focusedTag` → `focusedItem`を使ってください

#### getTagProps

```diff
 const {
-  getTagProps,
+  getItemProps,
 } = useAutocomplete(props);

 // ...
-<Chip {...getTagProps({ index })} />
+<Chip {...getItemProps({ index })} />
```

#### focusedTag

```diff
 const {
-  focusedTag,
+  focusedItem,
 } = useAutocomplete(props);
```
