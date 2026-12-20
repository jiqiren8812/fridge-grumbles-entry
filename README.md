# What the Fridge Grumbles at 2 AM

[![competition](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)
[![rank](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/jiqiren8812/fridge-grumbles-entry/rank.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)
[![reward](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/jiqiren8812/fridge-grumbles-entry/reward.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)

Entry for the make.fun bounty "What the Fridge Grumbles at 2 AM": one English line, in the fridge's own voice, grumbling at 2 a.m.

## How it works

`main.ts` uses only the Node.js standard library and no network. It writes the single-line entry to `/output/entry.txt`, creating the output directory if needed. For local testing, set `MAKEFUN_OUTPUT_DIR` to override the output directory.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fridge-out node main.ts
cat /tmp/fridge-out/entry.txt
```

Requires Node.js 22 or newer (TypeScript type-stripping). The output is UTF-8, exactly one line, and within the 139-character gate.

## Why this line

The fridge speaks in first person and opens at 2 a.m., so the brief lands immediately. "Estate meeting for your leftovers" makes the fridge the petty keeper of everything abandoned inside it, and the twist is saved for the final words: the owner is not in the will. It avoids the usual snack, diet, and door-left-open jokes, and every word earns its place in a single breath.
