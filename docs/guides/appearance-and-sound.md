---
title: Appearance and sound / 見た目と効果音
section: how-to
order: 9
description: Change the table’s cloth, colours, and card sounds. / テーブルの色や配色、カードの効果音を変えます。
---

## Theming / 見た目の設定

Every colour is a CSS variable on `.ht-root`: `--ht-surface`, `--ht-ink`,
`--ht-muted`, `--ht-rule`, `--ht-felt`, `--ht-felt-deep`, `--ht-felt-ink`,
`--ht-accent`, `--ht-accent-ink`, `--ht-playable`, `--ht-radius`, `--ht-card`
and `--ht-font`. Pass them as `theme` when you mount, or set them in a rule on
`.ht-root`, such as `hitotsu-table .ht-root { --ht-felt: #234; }`. For the
family's five cloths, the same set as the boards on itsutsu.com, say `cloth="blue"`
on the tag or `cloth: "blue"` when you mount; `set({ cloth })` changes it in place,
and `theme` is laid over it. `HITOTSU_CLOTHS` lists the colours, and `clothVars`
gives them as variables. The demo's header patches choose it, and the code on the
page says which.

色はすべて `.ht-root` の CSS 変数です。`--ht-surface`、`--ht-ink`、`--ht-muted`、`--ht-rule`、`--ht-felt`、`--ht-felt-deep`、`--ht-felt-ink`、`--ht-accent`、`--ht-accent-ink`、`--ht-playable`、`--ht-radius`、`--ht-card`、`--ht-font` があります。マウントするときに `theme` で渡すか、`hitotsu-table .ht-root { --ht-felt: #234; }` のように `.ht-root` の CSS ルールで指定します。itsutsu.com と同じ5種類のテーブルの色を使うには、タグに `cloth="blue"` と書くか、マウント時に `cloth: "blue"` と指定します。`set({ cloth })` ならゲームを続けたまま変えられ、`theme` の指定がその上に適用されます。`HITOTSU_CLOTHS` は色の一覧で、`clothVars` はそれを変数として返します。デモでは上部の色見本から選べ、選んだ色はページ内のコードに反映されます。

## Sounds / 効果音

Off unless asked: `sound: true` (or the `sound` attribute) plays a card dealt,
a card played and the deck shuffled, from real recordings. Nothing is fetched
until the first sound plays, and where a browser cannot play them a short sound
made in the page stands in. For your own control, `createCardSounds` from
`@johnmorrisdotca/hitotsu/card-sounds` gives a sound you can mute, set the
volume of and hand to `sound`.

効果音は指定しなければ鳴りません。`sound: true` または `sound` 属性を指定すると、配る音、出す音、シャッフルする音に実際の録音を使います。最初に音を鳴らすまでは何も読み込まず、ブラウザーで録音を再生できないときはページ上で作った短い音が代わりに鳴ります。音を自分で調整するには、`@johnmorrisdotca/hitotsu/card-sounds` の `createCardSounds` を使います。消音や音量の調整ができる効果音を作り、`sound` に渡せます。

The recordings are Kenney's Casino Audio, CC0, and
[CREDITS.md](../../CREDITS.md) says which, with where each came from and
the day its licence was checked.

録音は Kenney の Casino Audio（CC0）です。[CREDITS.md](../../CREDITS.md) に、使った録音、出典、ライセンスを確認した日を載せています。
