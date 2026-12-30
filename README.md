# Keys Inside

[![make.fun bounty](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01.svg)](https://make.fun/bounty/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)
[![rank](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01/laidian9798/keys-inside-line/rank.svg)](https://make.fun/bounty/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)
[![reward](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01/laidian9798/keys-inside-line/reward.svg)](https://make.fun/bounty/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)

A one-sentence excuse for the make.fun bounty
**Your Keys Locked Themselves Inside - One-Sentence Excuse**,
told by the keys themselves:

> You had a full minute at the door and chose to pat your pockets while looking at your phone, so I stayed inside.

## Why it works

- **The keys are keeping score.** "A full minute" is oddly precise —
  this is not a panicked object, it is a witness who timed the whole
  thing and has been waiting to testify.
- **The search defeats itself.** Patting your pockets is what you do
  to *find* your keys; doing it while looking at your phone means the
  hands are performing concern while the eyes are somewhere else.
  The ritual happened, the attention did not.
- **The verdict flips the blame.** The sentence ends with the keys
  making a decision — "so I stayed inside" — as if being locked in
  were a principled response to being ignored, not an accident.
  The human did not forget the keys; the keys declined to come.

One sentence, one comma, one period: setup, contradiction, verdict.

## Run it

Requires Node 22 or newer. No dependencies.

```sh
node main.ts
```

This writes the sentence (plus a trailing newline, UTF-8) to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, or `/output/entry.txt` when the
environment variable is not set:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Before writing, `main.ts` guards the sentence — length, single line,
exactly one period at the end, no `!` or `?`, the four story beats
in order, and the comma sitting directly before the final beat —
then reads the file back and compares it byte for byte.

## License

MIT — see [LICENSE](LICENSE).
