# Boost-X daily — 10 December 2026 edition

[![make.fun](https://img.shields.io/badge/make.fun-bounty-000000)](https://make.fun/bounty/boost-x-daily-20261210-2000)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261210-2000).

The real entry lives on X: four quote posts from
[@pilpek](https://x.com/pilpek), each quoting a different recent
[@makefunai](https://x.com/makefunai) post, each liked by the same
account, and each carrying make.fun, a tag of @makefunai, and this
edition's play code in its own words.

This repository is the hand-in envelope:

- `POSTS.json` — the four post addresses, in order.
- `main.ts` — a small Node 22 program (standard library only, no
  network) that validates `POSTS.json` and copies it unchanged into
  the output directory, so the house reads exactly what was committed.

Run it by hand with:

```sh
node --experimental-strip-types main.ts
```

It writes `out/POSTS.json` unless `MAKEFUN_OUTPUT_DIR` (or
`OUTPUT_DIR`, or a path argument) names another directory.

MIT licensed; see `LICENSE`.
