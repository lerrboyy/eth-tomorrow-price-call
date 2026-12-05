# ETH Tomorrow: Sharpest Price Call Wins $3

[![Competition](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![Rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/lerrboyy/eth-tomorrow-price-call/rank.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![Reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/lerrboyy/eth-tomorrow-price-call/reward.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

One short ETH forecast for the next day — a price call, a thesis, and a
checkable invalidation level — entered in the
[make.fun bounty](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0).
The judge ranks the argument, not the call that lands closest, so the entry
leads with a concrete mechanism and a falsifiable level.

## The call

> ETH $1,365 tomorrow — Friday's flush cut ETH 23% to a $1,244 low, but spot buyers defended $1,300 and BTC is stabilizing above $43,000, so the relief bounce carries ETH back toward the $1,400 shelf where longs were trapped; invalidation: a daily close below $1,240 breaks the flush low and opens $1,150.

## Why $1,365

Friday's flush cut ETH ~23% from the $1,610 high to a $1,244 low, but spot
buyers have since defended $1,300 and BTC is stabilizing above $43,000. The
bounce has a concrete mechanism — spot defense of $1,300 plus BTC
stabilization — so ETH grinds back toward the $1,400 shelf where trapped
longs will sell. The call sits below the shelf (a bounce, not a breakout)
and above the defense. The invalidation is checkable and below the flush
low: a daily close under $1,240 breaks the flush low and opens $1,150.

## Run

```sh
node main.ts
```

Writes the call, byte-exact with no trailing newline (303 characters, inside
the 1–600 gate), to `/output/entry.txt`. The program validates the text
against the gate and checks all three required parts are present — price
call, mechanism, invalidation level — before writing, then reads the file
back to confirm the write round-trips exactly. Fully deterministic: every
run produces identical output.

## License

MIT — see [LICENSE](LICENSE).
