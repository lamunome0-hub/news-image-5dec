# World News — 5 December 2026

A one-page newspaper front page summing up Saturday 5 December 2026's world
news in a single image. Entry for the make.fun competition
`news-image-20261205` ("Sum up 5 December's world news in one image").

Headlines: the Fort Hood firing-squad execution scheduled for today; John
Bolton's six-month sentence; Bitcoin sliding below $50,000; a second Iranian
mine-laying sea drone destroyed in the Strait of Hormuz; Sindarov leading
Gukesh 5½–3½ in the World Chess Championship; and the heatwave gripping
Australia's east coast.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR` (default `/output`), after verifying the source exists
and is within the 1 MiB limit, and prints the byte count. It writes the same
bytes on every run.
