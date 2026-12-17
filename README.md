# One-Pass Latin1 CSV Dedupe

[![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/Wanxt27/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/Wanxt27/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Entry for the [make.fun bounty](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
"Fastest CSV Dedupe Sprint in Node". `main.ts` writes `/output/entry.txt`:
a short Node program that reads `/input/<id>.in` and writes the deduplicated
CSV to `/output/<id>.out` — one read, one `indexOf` scan, one Set probe per
row, latin1 byte-exact, header printed once, first occurrence wins.
