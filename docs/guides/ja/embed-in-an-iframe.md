---
title: iframe で埋め込む
section: how-to
order: 18
description: 自分のスクリプトを動かせないページにも、埋め込みページの iframe 1つでテーブルを置けます。
---

埋め込みページの iframe を使えば、自分でコードを書く必要はありません。コンピューターと遊ぶテーブルが1つ表示され、ページのスタイルの影響も受けません。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hitotsu in an iframe</title>
  </head>
  <body>
<iframe
  src="https://johnmorrisdotca.github.io/hitotsu/embed/?rules=classic&amp;computers=3&amp;size=medium&amp;lang=en"
  title="A colour-card table"
  width="480"
  height="840"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>
  </body>
</html>
```

## アドレス

| キー | 値 | 指定しない場合 |
| --- | --- | --- |
| `rules` | `classic`, `party` | `classic` |
| `mode` | `classic`, `all-wild`, `launcher`, `ruthless`, `flip` | `classic` |
| `computers` | `1`〜`7` | `3` |
| `size` | `small`, `medium`, `large` | `medium` |
| `cloth` | `green`, `blue`, `red`, `black`, `wood` | `green` |
| `seed` | `1` 以上の整数 | 毎回新しく配る |
| `lang` | `en`, `ja`, `fr` | `en` |
| `theme` | `auto`, `light`, `dark` | 端末の設定 |

## 注意

- フレームには `title` と大きさを指定してください。コンピューターが多いときや幅が狭いときは高さがもっと必要で、入りきらない部分は切れます。
- フレームは何も保存しません。音をオンにすると、カードの音を jsDelivr から読み込みます。
