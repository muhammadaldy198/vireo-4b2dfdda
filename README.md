# vireo-4b2dfdda

[![make.fun](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/muhammadaldy198/vireo-4b2dfdda/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/muhammadaldy198/vireo-4b2dfdda/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

A dependency-free program that writes one coding-agent instruction to `entry.txt`.
The instruction requires causal regression evidence before claiming a bug is fixed.

## Run

Requires Node.js 22.18 or newer. The grading runtime is Node.js 22.23.4.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Without `MAKEFUN_OUTPUT_DIR`, the program writes `/output/entry.txt`.
It creates the output directory if needed and writes UTF-8 without a trailing newline.
It does not read stdin, make network calls, install dependencies, or load external code.

## Sentence

Before declaring a bug fixed, show a test that fails for that bug on the old code and passes unchanged on the fix, then rerun related tests and report anything you could not verify.

## Status

Local candidate only; not submitted or published. The sentence is 181 ASCII characters.
Local execution verifies formatting and determinism, not a make.fun judge score.

Repository-specific live rank/reward badges and GitHub About metadata must be added
once the eventual public owner is established, before any submission.
