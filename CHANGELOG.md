# Changelog

All notable changes to this project are written here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.8.0] - 2026-12-28

### Added

- Choose Ruthless or the two-sided Flip deck under The cards in the demo, in an embed or with `mode`. / ルースレスと両面のフリップを選べるようになりました。デモの「カード」、埋め込み、`mode` で指定できます。

## [1.7.3] - 2026-12-28

- The demo and the docs site have the family's new header, tabs, buttons and footer, from Kazoku UI 2.1. / デモとドキュメントサイトのヘッダー、タブ、ボタン、フッターを、Kazoku UI 2.1 の新しいものにしました。

## [1.7.2] - 2026-12-24

### Added

- The demo says what it is and credits its sources, has a "Put it in your page" panel with the code for a script tag, a module, React, Vue, Angular, Svelte and an iframe, and the embed page shows a credit line. デモに、ページ上部の説明とクレジット、「自分のページに入れる」パネルを加えました。パネルでは、script タグ、モジュール、React、Vue、Angular、Svelte、iframe のコードを選べます。埋め込みページにもクレジットを表示します。
- Guides for a plain page, bundlers, frameworks, an iframe and TypeScript, whose examples are built and run from the packed package, and Japanese pages for the other guides. ビルドしないページ、バンドラー、フレームワーク、iframe、TypeScript のガイドを加えました。例は、npm で配るのと同じ形にまとめたパッケージを使って、ビルドして実行しています。ほかのガイドにも日本語のページを用意しました。

### Changed

- The demo has the family's newest header, with the language button beside the Menu, and each setting is a row of buttons of its own. デモのヘッダーをファミリーの最新のものにしました。言語のボタンはメニューの横にあります。設定は、項目ごとにボタンの列にしました。
- The demo's tag and script samples under the table are gone, since "Put it in your page" gives the code; the command line stays as one line under it. テーブルの下にあったタグとスクリプトの例をなくしました。コードは「自分のページに入れる」でコピーできます。コマンドラインの例は、その下に1行だけ残しています。
- The iframe code's title is in the chosen language. iframe のコードの title は、選んだ言語になります。

### Fixed

- The embed page now takes `mode` from its address, so the iframe code for a wilds-only or launcher table shows that table. 埋め込みページがアドレスの `mode` を読むようになりました。ワイルドのみやランチャーの iframe のコードで、そのとおりのテーブルが表示されます。
- A few Japanese words are plainer. 日本語のいくつかの言葉を分かりやすくしました。

## [1.7.1] - 2026-12-23

### Changed

- The README is in English and Japanese: every heading is in both, and each English paragraph is followed by its Japanese. The keyword list is shorter.

### Fixed

- The demo and docs have higher text contrast. The table exposes the card in play and the remaining draw count to assistive technology, and the standalone embed has a heading and main landmark.
- Switching between English and Japanese keeps the table and setup controls steady at tablet widths.
- The React table applies the `cloth` option to the felt.
- Buttons, tabs and other controls are no longer selected as text when they are pressed or dragged.
- The buttons that choose yellow or green after a wild card have dark text, so their names can be read.

## [1.7.0] - 2026-12-06

### Added

- The table, the card names read to a screen reader and the command line in French: `language: "fr"`, `lang="fr"` or any `fr-*` page, `--lang fr` or a French system. `HITOTSU_STRINGS_FR` is exported, and every line that names a seat agrees with "Vous". Listed beside the English in `docs/strings-fr.md`.

## [1.6.1] - 2026-11-03

### Fixed

- A seat's name keeps together: in Japanese on a 390px phone with three computers, "コンピューター1" no longer breaks after タ and leaves ー1 alone on a line. A seat is at least 148px wide (two to a row on a phone, and on the narrowest phones with a slightly smaller name), a name breaks only if it is longer than any seat, and the seats make the same rows in English and Japanese. The README's pictures are retaken.

- The README opens with the package's thumbnail, and the demo carries it as its link preview (og:image) and publishes the card, a dark card and an icon on Pages at `thumbnail.png`, `thumbnail-dark.png` and `icon.png`.

## [1.6.0] - 2026-11-02

### Added

- **Two modes, chosen at the set-up** (`mode: "classic" | "all-wild" | "launcher"`, the `mode` attribute and a Builder row; `classic`, the game as it was, is the default and a table kept before this reads as classic). **All wild** plays a deck of 112 wilds with no colour and no number (plain wilds, Skip, Reverse, Draw Two, Wild Draw Four): every card goes on any card, the first wild opens on a colour the seed picks, and there is no challenging a Wild Draw Four. **Launcher** has no draw pile to count: a draw fires 1 to 4 cards at the player, a Draw Two 2 to 6 and a Wild Draw Four 4 to 10, drawn from the seed and the move number so a kept game plays out the same, and nothing stacks. `HITOTSU_MODES`, `HITOTSU_ALL_WILD_DECK`, `hitotsuLaunch` and `hitotsuOpeningColour` are exported. Ruthless and Flip are not here yet.
- A table can be laid in the family's five cloths by itself, not only by a page's theme: `<hitotsu-table cloth="blue">`, `mountHitotsu(el, { cloth })` and `set({ cloth })`, the `cloth` embed parameter and Builder option, with `HITOTSU_CLOTHS`, `isCloth` and `clothVars`. The demo's code says which cloth is on the table.
- `pnpm test:frameworks` (`scripts/check-frameworks.mjs`) builds the README's React, Vue, Svelte, Angular and plain-page examples from the packed tarball and plays them in Chromium and WebKit, in CI too.

## [1.5.0] - 2026-11-02

### Added

- A house rule, **Finish on a number card** (`finishOnNumber`, off in both presets): the last card of a hand must be a number, so an action card or a wild left alone in a hand is not playable (or stackable, or a jump-in) and that player draws instead. The published rules allow going out on an action card, so the rule is off by default. `readHitotsuOptions` reads a set of options kept before this field existed as played without it; a `HitotsuOptions` object written out by hand now needs the field.

## [1.4.2] - 2026-10-31

### Fixed

- The release check no longer fails when the full-table play-out takes a little over five seconds. On Node 24 that case took about 4.4 seconds, and the release runner went past the five-second limit.

## [1.4.1] - 2026-10-31

### Changed

- Biome replaces ESLint as the formatter and linter, with the family's shared settings in `scripts/biome-family.json`; `pnpm lint` checks formatting too, and `pnpm format` applies it. The code is formatted once to 120 columns. Nothing a user of the package sees has changed.
- TypeScript targets ES2022, treats an indexed read as possibly missing, and refuses switch fallthrough and unmarked overrides.
- `pnpm check` also holds every source file to at most 500 lines of code (`scripts/check-size.mjs`; blank lines, comments, tests and data files are not counted).

## [1.4.0] - 2026-10-14

The table takes the family's standard embed attributes and has a shared builder, and the package has an English and Japanese documentation site with a checked example for every export. The rules, shuffles and saved games are unchanged.

### Added

- Add the bilingual documentation site with checked public examples, guides, local search and machine-readable pages.
- Add shared table builder and validated no-storage iframe, reflected presentation settings, `points` and host `options`; keep numeric `size` match aliases and existing game/deal access.
- Preserve play while changing words, colours and sound; support custom tags and shadow-root styles.
- Compose move/load/finish/error events with JSON-safe data; event games use seat labels while local getters and callbacks keep private names.
- Share a package-independent embed builder for option controls, preview adapters, code tabs and shareable links.

### Changed

- Synchronize documentation tooling for repository layouts, generated type references, Node entry points and repository-specific README links.
- Keep large documentation resource catalogues on the entry index and the active resource beside core navigation, preserving every reference page; render valid default imports in HTML and Markdown.
- Group the package family by kind, alphabetize each group, and include the geography packages and REST in Pieces in the shared footer and README.
- Update the shared family description for addresses in all seven supported countries, including France and Germany.

## [1.3.2] - 2026-10-06

Nothing that was exported has changed. The README is the family's one layout, in full.

### Added

- The README has a picture of the demo on a desk and on a phone, in light and dark, taken from the demo by `pnpm screenshots:readme` (the pictures are in `docs/images/` and are not in the package), pictures of the table, the largest table, party mode, the deck, the options and the code panel, an Examples section of eleven examples that run, examples for Vue, Svelte and Angular beside React's, and an Accessibility section.
- `pnpm test:readme` type-checks and runs every TypeScript and JavaScript example in the README against the built package, as a job of its own in CI; `src/readme.test.js` holds the README to the family's standard (sections in order, languages on code fences, pictures with alt text and a caption, no marketing words, version pins) in `pnpm check`; `pnpm test:package` fails if a picture or anything under `docs/` is in the packed package.

### Changed

- The credits for the card sounds are `CREDITS.md` at the top of the package, not `docs/credits.md`, so that they are still in the package when nothing from `docs/` is. The words of the credits are unchanged.
- `docs/strings-ja.md` is no longer in the packed package, as in the rest of the family: it is read on GitHub, from the README's link, and the pictures and documents under `docs/` are not installed.
- `pnpm pictures` is `pnpm screenshots:readme`, and takes WebP pictures in light and dark under `docs/images/`; `docs/desktop.jpg`, `docs/phone.jpg` and `docs/deck.jpg` are gone.
- Repository only: the package and everything it exports are unchanged. `CONTRIBUTING.md` is the family's one text with a section of its own for Hitotsu, held to the master in johnmorrisdotca/.github by `src/family.test.js`; `ci.yml` and `pages.yml` are the family's one text (`pnpm check`, the demo, and the package on Linux, macOS and Windows), and any jobs of the package's own after them.
- The demo's page titles read `Hitotsu · pitch`, like the rest of the family's.
- The demo's own stylesheet is `demo/hitotsu.css`, named for the package like the family's.

### Fixed

- The API reference page wraps a long entry path instead of running about 2 px wider than a 360 px screen. Nothing the package exports has changed.

## [1.3.1] - 2026-10-05

Nothing that was exported has been changed or removed.

### Added

- A test holds every `@johnmorrisdotca/hitotsu@N` version pin in the README to this package's major version.
- The entry point `@johnmorrisdotca/hitotsu/element/define`, the name every other package of the family gives its tag-registering entry. `@johnmorrisdotca/hitotsu/element-define` stays as an alias of it.

### Changed

- The family's list, in the README and in the demo's footer, names all twenty-four packages, Karakuri and Houseki included.
- The npm description is one sentence of 250 characters or fewer, so npm and its search show it whole; it is also the repository's About text. `homepage` is the demo site and `author` is `"John Morris"`, the same in every package.
- The GitHub Actions workflows use the current versions of the actions (checkout 7, setup-node 7, pnpm/action-setup 6; configure-pages 6, upload-pages-artifact 5 and deploy-pages 5 for Pages), which clears GitHub's Node 20 deprecation warning.
- `package.json` gains `main`, `module` and `types` for older tools, and an `import` condition on every entry.

## [1.3.0] - 2026-10-01

### Changed

- **Needs Node 22 or later; Node 20 is no longer supported.** Nothing else changed.

## [1.2.0] - 2026-10-01

### Added

- **The table in Japanese.** `language: "ja"` (or the page's `lang`, which it
  follows unless told) says every word at the table in Japanese, card names
  for a screen reader included: 赤の5. `HITOTSU_STRINGS_JA`, `hitotsuStrings`
  and `hitotsuLanguageOf` are exported, and `docs/strings-ja.md` lists every
  string beside its English. The Japanese has not yet been read by a native
  reader.
- **`<hitotsu-table>`**, a tag for a table with no script of your own
  (`@johnmorrisdotca/hitotsu/element` and `/element-define`).
- **Card sounds**, off unless asked: `sound: true`, or the tag's `sound`
  attribute. A card dealt, played and the deck shuffled, from Kenney's Casino
  Audio (CC0; `docs/credits.md`). `createCardSounds` is
  `@johnmorrisdotca/hitotsu/card-sounds`.
- **A command line**, `hitotsu`: `deal`, `play` and `check`, in English and
  Japanese, the same cards for the same seed on every machine.
- `VERSION`, `test:package` and a three-system package check in CI and in the
  release, issue templates, and a `docs.test.js` that holds the README's
  tables and examples to the code.

### Fixed

- The README said the package was not on npm. It is.
- The README said the colours could be set on any ancestor. They are set in a
  rule on `.ht-root`, or as `theme`.

### Changed

- The demo has a Sound switch, a link to the deal on the table (`?rules=`, `?computers=` and `?seed=`), and a "Using it" panel that writes the table out as a tag, a script and a command line.
- **A Help switch in the demo.** Beside the language chooser in the family header, shared by every demo. Off (the default) the page is as it was; on, each option row (the rules, the number of computers) says in one plain line what it does, in English or Japanese, and every button in it has the same words as its hover text. Kept on the device.


## [1.1.0] - 2026-10-01

### Changed

- **The draw pile and the card in play sit level.** They are now the same box,
  a card over a one-line caption (the new optional `inPlay` string, "In play"
  unless said), so the two cards share a top and a bottom and the direction
  mark sits level with the middle of them. The draw pile's caption used to be
  taller than the card in play's and pushed its card up.
- The table's buttons (Keep it, Take, Challenge, a colour) are at least 44
  pixels tall.

### Added

- The demo is on the family's standard: the shared header and footer, English
  and Japanese (the Japanese not yet read by a native reader), the family's
  cloth patches (the table wears the cloth chosen), rules and number of
  computers chosen with a press, and an API reference page in the same frame.
  It is tested in a real browser on a phone and a desk (`pnpm test:demo`).

## [1.0.1] - 2026-09-30

### Fixed

- The package loads through `require()` as well as `import` (Node 22 and
  later load the ES module either way), so a tool that compiles to CommonJS,
  such as Playwright's test runner, can use it.

## [1.0.0] - 2026-09-30

### Added

- Each version tag builds the package and attaches its tarball to a GitHub
  release, which is how projects install it until it is on npm.

### Changed

- The first stable version: the rules, the table, the card drawing and the
  mounted UI are the public API, and a change that breaks one of them is a new
  major version.

## [0.1.0] - 2026-09-30

### Added

- The game for two to eight: match the colour or the number, skip, reverse,
  draw two, wild, wild draw four, and the call with one card left. Scored by
  the cards left in the other hands, to 200 or 500 points or one hand.
- Its own deck of 108 cards, drawn as SVG: four colours, each with one of the
  five elements in its corners (火 土 木 水) so no card is told by colour alone.
- The popular house rules, each an option: stacking (same card, or any draw
  card on any), jump-in, sevens and zeros, draw until you can play, and the
  Wild Draw Four challenged or played without bluffing. Classic and Party
  presets.
- A computer player that stacks, challenges, saves its wilds and always calls.
- Games kept as a line of text (the set-up, the seed and the moves) and read
  back by replaying them through the rules.
- A table for several devices: set-ups and moves as they arrive over the wire,
  checked, with jumping in taken off.
- `mountHitotsu`, a table to play against computers on any page, and
  `HitotsuTable`, `HitotsuCardImage` and `HitotsuCardDrawing` for React, from
  `@johnmorrisdotca/hitotsu/react`.
- A static demo, published to GitHub Pages.

[Unreleased]: https://github.com/johnmorrisdotca/hitotsu/compare/v1.8.0...HEAD
[1.8.0]: https://github.com/johnmorrisdotca/hitotsu/compare/v1.7.3...v1.8.0
[1.7.3]: https://github.com/johnmorrisdotca/hitotsu/compare/v1.7.2...v1.7.3
[1.7.2]: https://github.com/johnmorrisdotca/hitotsu/compare/v1.7.1...v1.7.2
[1.7.1]: https://github.com/johnmorrisdotca/hitotsu/compare/v1.7.0...v1.7.1
[1.7.0]: https://github.com/johnmorrisdotca/hitotsu/compare/v1.6.1...v1.7.0
[1.6.1]: https://github.com/johnmorrisdotca/hitotsu/compare/v1.6.0...v1.6.1
[1.6.0]: https://github.com/johnmorrisdotca/hitotsu/compare/v1.5.0...v1.6.0
[1.4.0]: https://github.com/johnmorrisdotca/hitotsu/compare/v1.3.2...v1.4.0
[1.3.1]: https://github.com/johnmorrisdotca/hitotsu/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/johnmorrisdotca/hitotsu/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/johnmorrisdotca/hitotsu/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/johnmorrisdotca/hitotsu/compare/v1.0.1...v1.1.0
[1.0.1]: https://github.com/johnmorrisdotca/hitotsu/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/johnmorrisdotca/hitotsu/compare/v0.1.0...v1.0.0
[0.1.0]: https://github.com/johnmorrisdotca/hitotsu/releases/tag/v0.1.0
