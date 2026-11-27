# Deal Radar — Black Friday 2026 Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/MrChrismast88/black-friday-deal-finder/rank.svg)](https://make.fun/competition/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/MrChrismast88/black-friday-deal-finder/reward.svg)](https://make.fun/competition/black-friday-deal-finder-01)

A static deal finder for Black Friday & Cyber Monday 2026: 26 real deals,
each with its store, sale price, usual price, discount (computed from the
two prices), a link to the product at the store, the time the price was
checked, the source that named the price, and an honest verdict — new low,
strong price, routine sale — with the evidence for it.

Every price was read on Friday 27 November 2026 from the deals source named
on each deal. Search and filters (category, store, minimum discount) and
sorting (biggest discount, biggest saving, lowest price, new lows first)
all work; every deal has its own detail page on a hash route.

## Run it

```sh
node serve.ts   # http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library.

## License

MIT — see [LICENSE](LICENSE).
