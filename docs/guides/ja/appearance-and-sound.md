---
title: 見た目と効果音
section: how-to
order: 9
description: テーブルの色や配色、カードの効果音を変えます。
---

## 見た目の設定

色はすべて `.ht-root` の CSS 変数です。`--ht-surface`、`--ht-ink`、`--ht-muted`、`--ht-rule`、`--ht-felt`、`--ht-felt-deep`、`--ht-felt-ink`、`--ht-accent`、`--ht-accent-ink`、`--ht-playable`、`--ht-radius`、`--ht-card`、`--ht-font` があります。マウントするときに `theme` で渡すか、`hitotsu-table .ht-root { --ht-felt: #234; }` のように `.ht-root` の CSS ルールで指定します。itsutsu.com と同じ5種類のテーブルの色を使うには、タグに `cloth="blue"` と書くか、マウント時に `cloth: "blue"` と指定します。`set({ cloth })` ならゲームを続けたまま変えられ、`theme` の指定がその上に適用されます。`HITOTSU_CLOTHS` は色の一覧で、`clothVars` はそれを変数として返します。デモでは上部の色見本から選べ、選んだ色はページ内のコードに反映されます。

## 効果音

効果音は指定しなければ鳴りません。`sound: true` または `sound` 属性を指定すると、配る音、出す音、シャッフルする音に実際の録音を使います。最初に音を鳴らすまでは何も読み込まず、ブラウザーで録音を再生できないときはページ上で作った短い音が代わりに鳴ります。音を自分で調整するには、`@johnmorrisdotca/hitotsu/card-sounds` の `createCardSounds` を使います。消音や音量の調整ができる効果音を作り、`sound` に渡せます。

録音は Kenney の Casino Audio（CC0）です。[CREDITS.md](../../../CREDITS.md) に、使った録音、出典、ライセンスを確認した日を載せています。
