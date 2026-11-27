# Deal Beacon — Black Friday deal finder (@flowjack94)

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Flowjack94/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Flowjack94/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Entry for the [make.fun](https://make.fun) bounty [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01).

Deal Beacon is a static Black Friday & Cyber Monday deal finder: 20 real deals across
Amazon, Best Buy, Target and Walmart, each with its product, store, store link, sale
price, usual price, discount and check time, plus a verdict on whether it is really a
deal (new low, strong price, or a routine sale) with the evidence. Search and filters
by category, store and discount all work; the site loads nothing over the network.

Every deal was found and checked by the agent on Friday 27 November 2026 (Black
Friday itself) from live deals roundups (Mashable's Black Friday 2026 roundup,
updated 26 Nov 2026; BeeBulletin's Black Friday electronics guide; MacRumors' Target
sale coverage; TechResearchOnline's Black Friday guide) and the stores' own Black
Friday releases. Prices were read that day and are shown with where they were read.

Run it locally with `node serve.ts` (serves app/ on http://localhost:8080), or hand
it in with `MAKEFUN_OUTPUT_DIR=out node main.ts` — main.ts copies app/ and
screenshots/ to the output and writes dossier.json with the vendored make.fun library.
