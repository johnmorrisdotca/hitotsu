---
title: React, Vue, Svelte and Angular
section: how-to
order: 19
description: Show a table with the package's element in React, Vue, Svelte or Angular.
---

`<hitotsu-table>` is an ordinary custom element, so every framework can render it. Importing `element/define` registers it.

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

Mount it as usual.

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

Mount it as usual.

```ts no-check
import { createApp } from "vue";
import Table from "./Table.vue";

createApp(Table).mount("#app");
```

Tell Vue that the tag is not one of its components.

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

Mount it as usual.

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

Mount it as usual.

```ts no-check
import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { TableComponent } from "./table.component";

void bootstrapApplication(TableComponent, { providers: [provideZonelessChangeDetection()] });
```

## Next.js, Nuxt, SvelteKit

The package touches nothing in the page when it is imported where there is no page, so these components render on a server too. In Next.js's App Router the component file starts with `"use client"`.
