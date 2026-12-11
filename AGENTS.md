# Agents: hitotsu

- **Ports.** Only 8550 to 8574 (this repo's block): 8550 demo and dev server, 8551 browser tests, 8552 pictures, 8553 and up for anything else and for worktrees. Nothing here opens a port today: the demo tests and the README pictures serve `site/` to the browser through routes. A server or Playwright run of your own names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
