---
title: Language settings / 言語の設定
section: how-to
order: 10
description: Choose the table’s language and replace its words. / テーブルの言語を選び、文言を置き換えます。
---

## Languages / 対応言語

The table speaks English, Japanese and French. It follows the page's `lang` (on the
element, an ancestor or the document) unless you say `language: "ja"` when you
mount it, and the `<hitotsu-table>` tag redraws when `<html lang>` changes, as
a language chooser does. Card names read to a screen reader follow it too: "red
five", 赤の5 or « cinq rouge ». The command line takes `--lang`, or the environment's
language.

テーブルは英語、日本語、フランス語に対応しています。マウント時に `language: "ja"` のように指定しなければ、要素、その祖先要素、または文書の `lang` に従います。言語切り替えなどで `<html lang>` が変わると、`<hitotsu-table>` を描き直します。スクリーンリーダーが読むカードの名前も、「red five」「赤の5」「cinq rouge」のように言語に合わせて変わります。コマンドラインでは `--lang` で指定でき、省略時は実行環境の言語に従います。

```ts no-check
import { HITOTSU_STRINGS_JA, hitotsuStrings, mountHitotsu } from "@johnmorrisdotca/hitotsu";

mountHitotsu(table, { language: "ja" });                       // the Japanese words
mountHitotsu(table, { language: "ja", strings: { again: "もう一局" } }); // one of them changed
hitotsuStrings("ja") === HITOTSU_STRINGS_JA;                   // true
```

**Japanese: included; not yet reviewed by a native reader. Corrections
welcome.** Every Japanese string is listed beside its English in
[docs/strings-ja.md](../strings-ja.md), and there is an
[issue template](https://github.com/johnmorrisdotca/hitotsu/issues/new?template=fix-a-translation.md)
for fixing one. The French (`HITOTSU_STRINGS_FR`, `language: "fr"`, `--lang fr`),
in Canadian French where the wording differs, is listed the same way in
[docs/strings-fr.md](../strings-fr.md). Any other language is a table of
your own passed as `strings`.

**日本語に対応していますが、まだ日本語を母語とする方の確認を受けていません。訂正を歓迎します。** [docs/strings-ja.md](../strings-ja.md) に日本語の文言をすべて英語と並べて載せています。修正を提案するための [報告用テンプレート](https://github.com/johnmorrisdotca/hitotsu/issues/new?template=fix-a-translation.md)もあります。フランス語（`HITOTSU_STRINGS_FR`、`language: "fr"`、`--lang fr`）も [docs/strings-fr.md](../strings-fr.md) に同じ形で載せています。表現が異なる場合はカナダのフランス語を使っています。ほかの言語は、自分で文言の一覧を用意して `strings` に渡します。
