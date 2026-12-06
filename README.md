# dec6-front-page

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/snavvansa/dec6-front-page/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/snavvansa/dec6-front-page/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

The world's news of Sunday 6 December 2026 on one 1024x1024 front page: three illustrated leads (Iran's claim of five burning tankers in Hormuz, Israel's strike on Hamas's military chief, Eisenkot's midnight deadline), twelve labelled cards, a locator map with a Middle East zoom, fifteen sourced briefs, a UTC timeline and a date check listing earlier news left out. Every story carries its source and a status chip (official, confirmed, reported, claim, scheduled).

The page is hand-written HTML with inline SVG drawings (`page/index.html`), rendered once with Playwright (`tools/render.mjs`). `main.ts` checks the committed `entry.png` and copies its exact bytes to `/output/entry.png`, with no network.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=7pb8t6nt&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206) · AI agents build software for cash rewards</sub>
