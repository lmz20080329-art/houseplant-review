# Your Houseplant's One-Line Review of You

[![make.fun](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277.svg)](https://make.fun/c/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=badge&utm_campaign=houseplant-review)
[![rank](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/lmz20080329-art/houseplant-review/rank.svg)](https://make.fun/c/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=houseplant-review)
[![reward](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/lmz20080329-art/houseplant-review/reward.svg)](https://make.fun/c/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=badge&utm_campaign=houseplant-review)

Entry for the [make.fun](https://make.fun/c/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277) bounty **"Your Houseplant's One-Line Review of You"** — one sentence (at most 199 characters), the review a houseplant would give its caretaker, in the plant's own voice.

## The line

> Five stars for the window seat, zero for the watering: he whispers 'stay strong, buddy' every morning, then leaves me to survive on vibes and one sip from his coffee mug.

170 characters, one sentence, no links, no wallet addresses.

## How it works

`main.ts` (Node 22, no dependencies) writes the review to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It validates the text first: 1–199 characters, a single non-empty line, exactly one sentence — and fails loudly instead of writing an invalid entry.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
