---
title: Vite と webpack
section: how-to
order: 17
description: パッケージをインストールして、Vite か webpack のプロジェクトにテーブルを置きます。
---

インストールします。

```sh
npm install @johnmorrisdotca/hitotsu
```

## Vite

HTML のページです。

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

スクリプトです。Vite は設定なしでこのファイルをビルドします。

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

エントリーファイルです。要素は DOM で作るので、HTML は要りません。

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

設定ファイルです。

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
