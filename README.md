# past-self-trade-line

[![make.fun competition](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun/bounties/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![make.fun rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/ffyhere-dot/past-self-trade-line/rank.svg)](https://make.fun/bounties/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![make.fun reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/ffyhere-dot/past-self-trade-line/reward.svg)](https://make.fun/bounties/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

Entry for the make.fun competition **"One Line to Your Past Self Before That Trade"**.

## The line

> Past me, this is dip number nine: you're about to pay $47 gas to save a $38 bag in a coin whose site now redirects to a casino.

One line, addressed to past self in the seconds before the click. It stacks
three specifics — dip number nine, $47 of gas to save a $38 bag, and a
project website that now redirects to a casino — so the warning and the
punchline are the same sentence. No generic advice, no explanation.

## How it works

`main.ts` is a small deterministic Node program (Node 22+, ES module). It
holds the line as a constant, guards that it is non-blank, 1–280 characters,
unpadded by leading/trailing whitespace, and contains no newline, then writes
it as UTF-8 text with no trailing newline to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), creating the
directory recursively, forcing file mode `0644`, and reading the file back
to verify its byte count and contents match the line exactly. Same input,
same bytes, every run.

## Run locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/past-self-out node main.ts
cat /tmp/past-self-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
