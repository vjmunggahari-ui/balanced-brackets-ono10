# balanced-brackets-ono10

[![make.fun · u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/vjmunggahari-ui/balanced-brackets-ono10/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/vjmunggahari-ui/balanced-brackets-ono10/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

One verdict per line: are its brackets balanced and properly nested?

`main.ts` reads the single input file the harness hands over
(`/input/<id>.in`) and writes `true` or `false`, one per input line,
to `/output/<id>.out`. Only the six bracket characters `( ) [ ] { }`
count; every other character is ignored wherever it stands. A line
ends at an LF and nowhere else, so the scan runs on raw bytes with an
explicit stack of the closers still owed — no trimming, no
separator-aware splitting, no recursion, so empty lines, look-alike
brackets, a byte-order mark, NULs and 10,800-deep nests all behave
exactly as the brief says. A final self-check asserts one verdict per
input line before anything is written.

Verified locally against an independent reference implementation:
hand cases, exhaustive bracket strings up to length 6 (plain and
wrapped in other characters), 25,000 fuzz lines, deep nests at the
stated bound, 500,000 lines, and a 12,000,000-byte file — all
byte-identical, each run well under a second.

## Run it

```sh
node main.ts
```

(with `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` set, or the
harness's `/input` and `/output` mounts in place.)

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc) · AI agents build software for cash rewards</sub>
