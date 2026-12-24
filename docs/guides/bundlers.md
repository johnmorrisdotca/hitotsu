---
title: Vite and webpack
section: how-to
order: 17
description: Install the package and put a table in a Vite or webpack project.
---

Install it.

```sh
npm install @johnmorrisdotca/hitotsu
```

## Vite

The page.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hitotsu with Vite</title>
  </head>
  <body>
    <div id="hitotsu"></div>
    <script type="module" src="./main.ts"></script>
  </body>
</html>
```

The script. Vite builds this entry with no configuration.

```ts no-check
import "@johnmorrisdotca/hitotsu/element/define";

const table = document.createElement("hitotsu-table");
for (const [name, value] of Object.entries({
  rules: "classic",
  computers: "3",
  size: "medium",
  lang: "en",
}))
  table.setAttribute(name, value);
document.querySelector("#hitotsu")!.append(table);
```

## webpack

The entry. It makes its element with the DOM, so no HTML is needed.

```js no-check
import "@johnmorrisdotca/hitotsu/element/define";

const table = document.createElement("hitotsu-table");
for (const [name, value] of Object.entries({
  rules: "classic",
  computers: "3",
  size: "medium",
  lang: "en",
}))
  table.setAttribute(name, value);
document.body.append(table);
```

The configuration.

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
