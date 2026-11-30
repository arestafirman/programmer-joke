# The One-Liner Room: Funniest Programmer Joke

[![The One-Liner Room: Funniest Programmer Joke](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![Rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/arestafirman/programmer-joke/rank.svg)](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![Reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/arestafirman/programmer-joke/reward.svg)](https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

> I left a console.log in production. It prints 'here' 40,000 times a day, and nobody dares remove it.

## Why it wins

Two beats. Beat one, the setup: I left a `console.log` in production — a small slip every programmer has made at least once. Beat two, the punch in the last clause: the log prints a trivial `'here'`, yet it fires **40,000 times a day** and **nobody dares remove it** — one word of debug output became an untouchable part of the system. The punch is a concrete, numbered artefact, not a feeling. Remove the last clause and the joke collapses into a plain confession; that is the delete-last-clause test, and it passes.

## How it runs

`main.ts` (Node 22) writes the entry text to `/output/entry.txt` deterministically — no network, no randomness. It validates the 1–140 character gate and throws if the entry is outside it. Set `OUTPUT_DIR` to override the output directory for local tests:

```sh
OUTPUT_DIR=/tmp/pj-test-output node main.ts
```
