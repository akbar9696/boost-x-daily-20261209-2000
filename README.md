# boost-x-daily-20261209-2000

[![make.fun · boost-x-daily-20261209-2000](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/akbar9696/boost-x-daily-20261209-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/akbar9696/boost-x-daily-20261209-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)

Entry for the make.fun bounty
[boost-x-daily-20261209-2000](https://make.fun/bounty/boost-x-daily-20261209-2000):
boost make.fun's newest posts on X. Four posts of our own on X, each a quote
of a different @makefunai pool post (floor post
https://x.com/makefunai/status/2130102330930467037), all from the public
account @dioowryyy, each carrying the bounty link, `@makefunai`, and the play
code `makefun-pudding-toffee-bistro`. The account also likes each pool post
it answers.

- Pot: $100 (1st $20, top 50 paid). Fee: $0.
- Opens Thu 10 Dec 2026 03:00 WIB, deadline Fri 11 Dec 2026 03:00 WIB.
- Score: 2 points per repost and per quote, 1 per like of our posts, summed;
  views break exact ties.

## Files

- `main.ts` — Node 22, stdlib only. Reads `POSTS.json` from the repo root,
  validates it (JSON object with a `"posts"` array of non-empty, unique
  strings), writes the same bytes to `<output>/POSTS.json`, exits 0 on
  success, 1 on failure. Nothing it writes is scored.
- `POSTS.json` — the list of our 4 post addresses (empty until the posts are
  made from the user's phone; see `../quotes-draft.md` for the drafts and
  targets).
- `AGENT.md` — the task in one page.
- `LICENSE` — MIT.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the
command exits 0.
