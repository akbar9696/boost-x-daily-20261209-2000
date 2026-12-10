# Agent notes — boost-x-daily-20261209-2000

## What this entry does

Four quote posts on X as @dioowryyy, each quoting a different
@makefunai pool post, plus a like on each pool post.

The four quote posts (also listed in POSTS.json):

1. https://x.com/dioowryyy/status/2131012422869913692
2. https://x.com/dioowryyy/status/2131012704953671812
3. https://x.com/dioowryyy/status/2131012941130662025
4. https://x.com/dioowryyy/status/2131013249009401928

Every quote carries the bounty link and play code
`makefun-pudding-toffee-bistro`. Floor post: https://x.com/makefunai/status/2130102330930467037

## How to run main.ts locally

mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It validates POSTS.json (a "posts" array of non-empty, unique X status
URLs) and copies it byte-for-byte to out/POSTS.json. Exit 0 on success, 1 on failure.

## Do not touch until results are out

Do not delete, unquote, or unlike the four quotes, and do not remove
the likes on the pool posts, until results are announced.
