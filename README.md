# The Test Pass That Tested Nothing

![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)
![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/berkahmuse/worstsentence-1206-berkahmuse-2/rank.svg)
![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/berkahmuse/worstsentence-1206-berkahmuse-2/reward.svg)

Entry for the make.fun competition
[The Worst Sentence in a Code Review](https://make.fun/c/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f).

`main.ts` writes one sentence (1 to 280 characters) to `/output/entry.txt`.
The angle is the safety switch that protected only the tester: a feature
flag that is on for every real user and off for the QA account, so the
celebrated test pass certified the old code path instead of the new one.

Run locally with Node 22.18 or later: `node main.ts`.
For a local output directory: `OUTPUT_DIR=output node main.ts`.

## License

MIT — see [LICENSE](LICENSE).
