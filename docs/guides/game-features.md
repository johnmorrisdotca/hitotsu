---
title: Game features / ゲームの特長
section: explanation
order: 6
description: See what the game, rules engine, table, and deck provide. / ゲーム、ルールエンジン、テーブル、デッキの機能を紹介します。
---

## Features / 特長

- **The familiar game.** Numbers in four colours, Skip, Reverse, Draw Two,
  Wild and Wild Draw Four; the call with one card left, and two cards for
  forgetting it. Scored by the cards left in the other hands, to 200 or 500
  points, or a single hand.

  **おなじみの遊び方。** 4色の数字カードに、スキップ、リバース、ドローツー、ワイルド、ワイルドドローフォーがあります。手札が1枚になったら「ヒトツ！」と言い、忘れると2枚引きます。上がった人は、ほかの人の手札に残ったカードが得点になります。200点か500点を目指すことも、1回勝負で遊ぶこともできます。
- **Ruthless and Flip.** Choose a deck with `mode`. In Ruthless, 25 cards put
  you out and you can stack draws of equal or greater size. In Flip, every
  hand and both piles turn over. Wild Draw Colour cannot start or join a stack.
  Use `hitotsuOtherSide` to find the other face.

  **ルースレスとフリップ。** `mode` でデッキを選びます。ルースレスは手札が25枚になると脱落し、同じ枚数以上のドローカードを重ねられます。フリップでは全員の手札と両方の山を裏返します。ワイルドドローカラーは重ねられず、その上にも重ねられません。`hitotsuOtherSide` で反対の面を調べられます。
- **The house rules, as options.** Stacking draw cards (the same card, or any
  on any), jump-in, sevens and zeros, draw until you can play, and the Wild
  Draw Four challenged or played without bluffing. `HITOTSU_CLASSIC` and
  `HITOTSU_PARTY` are ready-made; mix your own.

  **ハウスルールをオプションで選べます。** ドローカードの重ね出し（同じカードだけ、またはどの組み合わせでも）、割り込み、7と0の手札移動、出せるまで引くルール、ワイルドドローフォーへの挑戦やブラフなしの設定があります。用意されている `HITOTSU_CLASSIC` と `HITOTSU_PARTY` のほか、自分で組み合わせることもできます。
- **Pure and replayable.** Every function takes a game and returns a new one.
  A game is its set-up, a seed and its moves, kept as one line of text and read
  back by playing the moves again through the rules, so a saved game can never
  hold a position the rules would not reach.

  **純粋関数で進め、再現できます。** どの関数もゲームの状態を受け取り、新しい状態を返します。設定、シード、手順を1行のテキストに保存し、読み込むときにルールどおりに手順を再現します。ルール上あり得ない局面は保存データに入りません。
- **A computer player** that stacks rather than takes, challenges a big hand's
  Wild Draw Four, saves its wilds, never bluffs and always calls. It sees only
  what a player at the table could.

  **コンピューター。** 引く代わりにドローカードを重ね、手札が多い相手のワイルドドローフォーには挑戦し、ワイルドは温存します。ブラフはせず、手札が1枚になったら必ず「ヒトツ！」と言います。テーブルにいる人と同じ情報だけを見ます。
- **Ready for several devices.** `readTableSetUp`, `startTable` and
  `readTableMove` check what arrives over the wire, and jumping in, a race no
  server can referee fairly, is taken off.

  **複数の端末に対応しています。** `readTableSetUp`、`startTable`、`readTableMove` は通信で受け取ったデータを確かめます。割り込みは、どちらが早かったかをサーバーで公平に判定できないため無効になります。
- **A deck of its own**, drawn as SVG: each colour carries one of the five
  elements in its corners (火 fire, 土 earth, 木 wood, 水 water), so no card is
  told by colour alone.

  **SVG で描いた専用デッキ。** 色ごとに五行のうち一つ（火・土・木・水）をカードの隅に入れているので、色だけに頼らず見分けられます。
- **A table for any page**, in plain DOM, as a `<hitotsu-table>` tag, and as
  React components for the table and the cards. Light and dark, and themeable.

  **どのページにも置けるテーブル。** DOM を直接使う方法、`<hitotsu-table>` タグ、テーブルとカードを表示する React コンポーネントが使えます。ライト・ダーク表示に対応し、見た目も変えられます。
- **English, Japanese and French**, at the table and on the command line, following the
  page's `lang`.

  **英語、日本語、フランス語。** テーブルとコマンドラインに対応しており、ページの `lang` に従います。
- **Card sounds**, optional: cards dealt, played and shuffled, from real
  recordings, fetched only when the first one plays.

  **カードの効果音。** 配る音、出す音、シャッフルする音には実際の録音を使います。効果音は任意で、最初に音を鳴らすときに読み込みます。
- **A command line**, `hitotsu`, that deals a game, lets computers play it out
  and reads a saved game back through the rules.

  **コマンドライン。** `hitotsu` でカードを配り、コンピューターに最後まで遊ばせ、ゲームの保存データをルールどおりに再現できます。
