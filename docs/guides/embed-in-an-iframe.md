---
title: Embed in an iframe
section: how-to
order: 18
description: Show a table on a page that cannot run your script, with one iframe of the embed page.
---

An iframe of the embed page needs no code of your own. It holds one table against the computers, and keeps it apart from your page's styles.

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

## The address

| Key | Values | Without it |
| --- | --- | --- |
| `rules` | `classic`, `party` | `classic` |
| `mode` | `classic`, `all-wild`, `launcher`, `ruthless`, `flip` | `classic` |
| `computers` | `1` to `7` | `3` |
| `size` | `small`, `medium`, `large` | `medium` |
| `cloth` | `green`, `blue`, `red`, `black`, `wood` | `green` |
| `seed` | a whole number from `1` | a new deal each time |
| `lang` | `en`, `ja`, `fr` | `en` |
| `theme` | `auto`, `light`, `dark` | the device |

## Notes

- Give the frame a `title` and a size. More computers and a small frame are taller, and what does not fit is cut off.
- The frame stores nothing. With sound on, the card sounds come from jsDelivr.
