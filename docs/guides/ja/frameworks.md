---
title: React、Vue、Svelte、Angular
section: how-to
order: 19
description: React、Vue、Svelte、Angular で、パッケージの要素を使ってテーブルを表示します。
---

`<hitotsu-table>` は普通のカスタム要素なので、どのフレームワークでも表示できます。`element/define` を読み込むと登録されます。

## React

`Table.tsx`

```tsx no-check
import "@johnmorrisdotca/hitotsu/element/define";
import { createElement } from "react";

export function Table() {
  return createElement("hitotsu-table", {
    rules: "classic",
    computers: "3",
    size: "medium",
    lang: "en",
  });
}
```

いつもどおりマウントします。

```tsx no-check
import { createRoot } from "react-dom/client";
import { Table } from "./Table";

createRoot(document.getElementById("app")!).render(<Table />);
```

## Vue

`Table.vue`

```vue no-check
<script setup lang="ts">
import "@johnmorrisdotca/hitotsu/element/define";

const table = {
  rules: "classic",
  computers: "3",
  size: "medium",
  lang: "en",
};
</script>

<template>
  <hitotsu-table v-bind="table"></hitotsu-table>
</template>
```

いつもどおりマウントします。

```ts no-check
import { createApp } from "vue";
import Table from "./Table.vue";

createApp(Table).mount("#app");
```

このタグが Vue のコンポーネントではないことを、Vue に伝えます。

```js no-check
import vue from "@vitejs/plugin-vue";

// `hitotsu-table` is the package's element, not a Vue component.
export default {
  plugins: [vue({ template: { compilerOptions: { isCustomElement: (tag) => tag === "hitotsu-table" } } })],
};
```

## Svelte

`Table.svelte` (Svelte 5)

```svelte no-check
<script lang="ts">
  import "@johnmorrisdotca/hitotsu/element/define";

  const table = {
    rules: "classic",
    computers: "3",
    size: "medium",
    lang: "en",
  };
</script>

<hitotsu-table {...table}></hitotsu-table>
```

いつもどおりマウントします。

```ts no-check
import { mount } from "svelte";
import Table from "./Table.svelte";

mount(Table, { target: document.getElementById("app")! });
```

## Angular

`table.component.ts`

```ts no-check
import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@johnmorrisdotca/hitotsu/element/define";

@Component({
  selector: "app-table",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<hitotsu-table
    [attr.rules]="table['rules']"
    [attr.computers]="table['computers']"
    [attr.size]="table['size']"
    [attr.lang]="table['lang']"
  ></hitotsu-table>`,
})
export class TableComponent {
  table = {
    rules: "classic",
    computers: "3",
    size: "medium",
    lang: "en",
  };
}
```

いつもどおりマウントします。

```ts no-check
import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { TableComponent } from "./table.component";

void bootstrapApplication(TableComponent, { providers: [provideZonelessChangeDetection()] });
```

## Next.js, Nuxt, SvelteKit

ページのない環境で読み込んでもページを操作しないので、これらのコンポーネントはサーバーでも描画できます。Next.js の App Router では、コンポーネントのファイルの先頭に `"use client"` を書きます。
