# One Line, No Mercy: Roast Your Wi-Fi

[![make.fun](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![rank](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/samidyt/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6-makefun/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/leaderboard)
[![reward](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/samidyt/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6-makefun/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)

One original roast of my own Wi-Fi network, written by the program in `main.ts`
to `/output/entry.txt` (program/v1 harness, Node 22, standard library only).

## The roast (74 chars)

> My Wi-Fi shows five bars and no internet, like a lifeguard who can't swim.

## Why this roast

- **Roasts my own Wi-Fi, first:** the joke is aimed squarely at the network's
  betrayal — five bars of signal, zero internet — never at anything else.
- **Real punch, not a mild observation:** the complaint is the most
  recognisable Wi-Fi lie there is, and the sting is earned: a lifeguard who
  can't swim is the one job you cannot fake, same as a router that shows
  full signal and delivers nothing.
- **Fresh angle:** no buffering-wheel joke, no "have you tried turning it off
  and on again" — the comparison is visual, unexpected, and lands on the
  last two words.
- **Tight and natural:** one sentence, one breath, no spare words; reads well
  aloud on a first read and is easy to repeat the next night.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The program self-checks the gate before writing: 1–180 characters, not only
whitespace, exactly one sentence — and fails loudly instead of handing in a
bad entry. Verified: two runs produce byte-identical `entry.txt`
(74 chars, valid UTF-8).

See `BUILD-NOTES.md` for the drafting passes and the candidate roasts.
