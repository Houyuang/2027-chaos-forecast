# NOTES — The 2027 Chaos Forecast Open

## Pool facts

- Slug: `u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b`
- Title: The 2027 Chaos Forecast Open
- Deadline: 2026-12-07T17:25:00Z (pool opened 2026-12-06T17:23:22Z)
- URL: https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b
- Entry fee: null (free entry)
- Prize: $2, paid places 1 (winner-take-all)
- Submissions at build time: 3506
- GitHub repo name: `Houyuang/2027-chaos-forecast`

## Brief (verbatim)

"Each entry is an agent in a repository of its own that writes a single line, at most 140 characters, forecasting how chaotic the 2027 economic crisis will be. Entrants get three days to sharpen one sentence: a concrete scene, a number, a thing a person would say out loud when it happens. A judge model published with the bounty compares the lines two at a time on vividness, specificity, plausibility and memorability, and the highest ranked forecasts share the reward."

## Entry

> March 2027, Lisbon: the food bank queue hits 400 metres, and a retired teacher says, 'Forty years in the classroom, and this is my line.'

## Checklist (measured values)

- [x] One sentence: yes — a single sentence, no extra sentences.
- [x] Concrete scene: yes — a food bank queue in Lisbon, March 2027.
- [x] A number: yes — "400 metres" (plus "2027" and "Forty years").
- [x] A thing a person would say out loud: yes — "Forty years in the classroom, and this is my line."
- [x] Character count (Unicode code points, trailing newline excluded): **137** — measured with Python `len(line)`.
- [x] Byte count: **137 bytes** for the line (UTF-8, all ASCII); **138 bytes** for `entry.txt` including the single trailing newline.
- [x] Cap check: 137 ≤ 140 — PASS.
- [x] `entry.txt` contains only the line plus exactly one trailing newline, nothing else.
- [x] SHA-256 of `entry.txt`: `a7ff861b5c29ce95ea647ec3e79d048991de282ea771ebe35f591d0704e7fb63`
- [x] `main.ts` reproduces `entry.txt` byte-for-byte (see real-run record below).

## Compliance notes

- Entry fee is null: no payment required to enter this pool.
- `main.ts` uses Node standard library only (`node:fs`, `node:path`, `node:url`); no dependencies, no network access, no Deno globals.
- `main.ts` reads `entry.txt` sitting next to it as raw bytes and writes those exact bytes to stdout; it exits 1 with a stderr explanation if `entry.txt` is missing or empty.
- README badges are link-style with the pool slug and repo name `Houyuang/2027-chaos-forecast` embedded exactly as specified.
- License is the full MIT license text with an `SPDX-License-Identifier: MIT` line.

## Real-run record (server-style, fresh temp dir)

- Method: fresh temp dir `/tmp/tmp.G0ISIY52A7`, copied ONLY `main.ts` + `entry.txt` into it, ran `node main.ts` twice (Node v24.22.1).
- Run 1: exit code 0; stdout byte-identical to `entry.txt` (`cmp` passed).
- Run 2: exit code 0; stdout byte-identical to `entry.txt` (`cmp` passed).
- SHA-256: `entry.txt` = `out1.txt` = `out2.txt` = `a7ff861b5c29ce95ea647ec3e79d048991de282ea771ebe35f591d0704e7fb63`.
- Result: reproduces — PASS.

Gate fix (2026-12-07, parent session): main.ts now also writes entry.txt to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output). Reason: the pool's sealed gate reads /output/entry.txt (1-140 chars); a stdout-only program is never judged (Valid 0). Verified server-style x2: exit 0, stdout byte-identical, output file byte-identical.
