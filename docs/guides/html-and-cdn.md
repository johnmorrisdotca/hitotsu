---
title: Plain HTML and CDNs
section: how-to
order: 16
description: Put a table on a plain page with one script tag from jsDelivr or unpkg.
---

A page needs no build step: one script tag from a CDN registers `<hitotsu-table>`.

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

## Notes

- Use `<script type="module">`.
- The address names the major version (`@1`). Name an exact version to stay on one.
