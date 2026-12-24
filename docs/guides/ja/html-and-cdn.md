---
title: HTML と CDN
section: how-to
order: 16
description: jsDelivr か unpkg の script タグ1つで、ビルドしないページにテーブルを置きます。
---

ビルドは要りません。CDN の script タグ1つで `<hitotsu-table>` が使えるようになります。

## jsDelivr

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hitotsu from jsDelivr</title>
  </head>
  <body>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hitotsu@1/dist/element-define.js"></script>
<hitotsu-table
  rules="classic"
  computers="3"
  size="medium"
  lang="en"
></hitotsu-table>
  </body>
</html>
```

## unpkg

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hitotsu from unpkg</title>
  </head>
  <body>
<script type="module" src="https://unpkg.com/@johnmorrisdotca/hitotsu@1/dist/element-define.js"></script>
<hitotsu-table
  rules="classic"
  computers="3"
  size="medium"
  lang="en"
></hitotsu-table>
  </body>
</html>
```

## 注意

- `<script type="module">` を使ってください。
- アドレスはメジャーバージョン（`@1`）を指定しています。同じバージョンを使い続けるには、正確なバージョン番号を指定してください。
