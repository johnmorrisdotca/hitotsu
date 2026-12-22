---
title: Table accessibility / テーブルのアクセシビリティ
section: explanation
order: 9
description: Understand how the table works with keyboards, screen readers, and display preferences. / キーボードやスクリーンリーダー、表示設定にテーブルがどう対応するかを説明します。
---

## Accessibility / アクセシビリティ

- **No card is told by colour alone.** Each colour carries one of the five elements in the card's corners (火 fire, 土 earth, 木 wood, 水 water, and 五 for a wild), and a face has its own mark (⊘ skip, ⇄ reverse, +2, +4), so a player who cannot tell red from green can still read the card.

  **カードは色だけに頼らずに見分けられます。** 色ごとに五行のうち一つ（火、土、木、水。ワイルドは五）を隅に入れ、絵柄ごとに記号（スキップは⊘、リバースは⇄、ほかに+2と+4）を付けています。赤と緑を区別しにくい人でもカードを読めます。
- **A screen reader hears every card and every turn.** Each card in the hand is a real `button` labelled with its name ("red five", 赤の5), and a card that may not be played is disabled. The line that says whose turn it is and what is wanted is an `aria-live="polite"` region, so the game is followed without moving focus; what just happened ("Computer 1 took 2.") is a plain line under it, which a screen reader finds by reading on, and is not announced by itself.

  **スクリーンリーダーでカードと各ターンを確認できます。** 手札のカードはどれも名前（「red five」「赤の5」など）が付いた `button` 要素で、出せないカードは無効になっています。誰の番か、何をすればよいかを示す行は `aria-live="polite"` の領域なので、フォーカスを移さずにゲームを追えます。直前の出来事（「コンピューター1は2枚引きました。」など）はその下に通常のテキストで表示され、読み進めると確認できます。自動では読み上げられません。
- **The keyboard.** The whole table is native buttons: Tab to a card, the draw stock, the call of Hitotsu or a colour, Enter or Space to press it.

  **キーボードで操作できます。** テーブルの操作には標準のボタンを使っています。Tab でカード、山札、「ヒトツ！」の掛け声、色の選択に移動し、Enter か Space で押します。
- **Touch targets and fit.** The table fits a phone at 390 pixels, with a hand that wraps rather than scrolls sideways.

  **タップする範囲と画面への収まり。** テーブルは幅390ピクセルのスマートフォンにも収まり、手札は横にスクロールせずに次の行へ並びます。
- **Reduced motion.** The table's one transition, a card lifting when it may be played, is off under `prefers-reduced-motion`.

  **動きを減らせます。** テーブルのアニメーションは、出せるカードが浮き上がる動きだけです。`prefers-reduced-motion` が有効なら動きません。
- **Sound is optional.** Off unless asked, never the only sign of anything: every move is also a line of text.

  **効果音は任意です。** 指定しなければ鳴りません。すべての手がテキストでも表示されるので、音だけで伝えることはありません。
- **Light and dark** follow the page, and every colour is a CSS variable (see [Theming](appearance-and-sound.md)).

  **ライト・ダーク表示**はページの設定に従い、すべての色は CSS 変数です（[見た目の設定](appearance-and-sound.md)を参照）。
- **Not yet.** The colour pairs have not been measured against WCAG contrast ratios, a computer takes 900 milliseconds to move (`computerMs` changes it) and a person cannot skip the wait, and the Japanese has not been read by a native reader (see [Languages](language-settings.md)).

  **まだ対応していないこと。** 色の組み合わせは WCAG のコントラスト比を測っていません。コンピューターが手を打つまで900ミリ秒かかり（`computerMs` で変更できます）、プレイヤーは待ち時間を飛ばせません。日本語はまだ母語話者の確認を受けていません（[対応言語](language-settings.md)を参照）。
