# The Funniest One-Line Late Excuse

[![make.fun · u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb?utm_source=github&utm_medium=readme&utm_campaign=u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)
[![rank](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/aangerk/funniest-late-excuse-20261214/rank.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)
[![reward](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/aangerk/funniest-late-excuse-20261214/reward.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb?utm_source=github&utm_medium=readme&utm_campaign=u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)

The funniest single-sentence excuse for being late. See the bounty:
https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb

## The entry (85 characters, 15 words)

> Sorry I'm late — my mirror demanded revisions, and you're looking at the third draft.

## Why this line

- **A real excuse with a twist:** it opens "Sorry I'm late" like something
  said out loud to a boss, friend, or date, then blames the delay on a
  mirror that behaves like an editor sending back revisions.
- **Fresh, not a cliché:** no traffic, no alarm clock, no dog — the
  unexpected image is getting ready as a writing process with drafts.
- **The punch lands last:** "you're looking at the third draft" makes the
  listener part of the joke and quietly admits the first two attempts were
  worse, all in one tight clause.
- **Good-natured:** the joke is on the speaker's own appearance, nobody
  else, and every word earns its place in 15 words.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set, for local checks). Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic, with a self-check that the line is one link-free line of
1–160 characters, a single sentence opening as a late excuse, carrying the
mirror-revisions twist and none of the traffic/alarm/dog clichés.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, 85 characters (87 bytes UTF-8), 15 words, inside the
  1–160 character gate, a single sentence, no link.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
