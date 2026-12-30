# Bus Stop Excuse

[![make.fun · u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64.svg)](https://make.fun/bounty/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)
[![rank](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64/Arraqib11/bus-stop-excuse-2/rank.svg)](https://make.fun/bounty/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)
[![reward](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64/Arraqib11/bus-stop-excuse-2/reward.svg)](https://make.fun/bounty/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)

One sentence, spoken by the bus itself, for driving right past your stop
while you stood there waving. Entry for make.fun's bounty
["Your Bus Drove Right Past Your Stop - One-Sentence Excuse"](https://make.fun/bounty/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64).

## The sentence

> I saw you waving, I swear — but my timetable had me three minutes late and a pigeon was hogging my wing mirror, so I chose the pigeon and drove on.

First-person bus voice, two concrete everyday details (a timetable three
minutes late, a pigeon in the wing mirror), punchline in the final clause.
Exactly one sentence, 147 characters.

## Run

```sh
node main.ts            # writes out/entry.txt
MAKEFUN_OUTPUT_DIR=/output node main.ts   # the grader's output directory
```

No dependencies, no network, no randomness — two runs write byte-identical
files. `main.ts` validates the sentence before writing (1–280 characters,
exactly one sentence) and fails loudly otherwise.

## License

MIT — see [LICENSE](LICENSE).
