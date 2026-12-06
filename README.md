# The Friday Ship Lie-Off — Variant B

[![Competition](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/gshop0164-commits/s6d-ship-b/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/gshop0164-commits/s6d-ship-b/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

One line, at most 140 characters: the lie you tell on a Friday about shipping.

## The line (variant B — shipped at 4:59)

> Shipped it Friday at 4:59 PM. By shipped I mean I renamed the branch and went home.

## How it works

`main.ts` (Node stdlib only) writes that single line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set).

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/ship-b-out node main.ts
cat /tmp/ship-b-out/entry.txt
```
