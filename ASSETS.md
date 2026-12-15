# Assets needed

Everything in `public/images/` is a PI-blue placeholder. Drop real files
in at these exact names and nothing else needs changing.

| File | Used in | Size | Notes |
|---|---|---|---|
| `hero-engineer.jpg` | Hero broker figure | 1456×816 | **supplied** — exposure reduced ~0.47 EV; doubles as the video poster |
| `hero-broker.mp4` | Hero broker figure | 1920×1080 | *optional* — see below |
| `step-occupation.jpg` | How it works — step 01 | 900×1000 | Portrait |
| `step-enquiry.jpg` | How it works — step 02 | 900×1000 | Portrait |
| `step-call.jpg` | How it works — step 03 | 900×1000 | Portrait |
| `broker-alex.jpg` | Talk to a broker | 1920×1080 | Sits under a heavy scrim; a darker frame suits it |
| `og-card.jpg` | Social share | 1200×630 | |
| `favicon.svg` | Browser tab | — | Currently a typeset "PI" on brand blue |

## Hero video

The hero figure is already a video slot. Drop a loop in at
`public/images/hero-broker.mp4` and flip `useVideo` to `true` at the top
of `Hero.astro` — the jpg stays as the poster and as the no-JS fallback,
and `motion.js` freezes the loop on the poster frame under
`prefers-reduced-motion`.

Same encode settings that worked for the Simple Insurance hero: H.264,
no audio track (autoplay needs this), `-crf 27`, `-movflags +faststart`.
That took a 2.9 MB source down to 1.2 MB. Send the raw file and I'll
compress it and pull the poster from frame one.

Note the desktop crop is wide (1800:760) and keeps roughly the middle
75% of the frame vertically — worth composing for if the video is shot
fresh.

## Logo

Done — both supplied exports are in, as real outlined paths in
`src/data/logo.js` and rendered through `Brand.astro`.

The two variants are **not** an inversion of each other, so `tone` picks a
fill set rather than flipping colours:

| | Tile | S | Dot | Wordmark |
|---|---|---|---|---|
| `tone="dark"` — light surfaces (`PI-logo-white`) | ink | PI blue | white | ink |
| `tone="light"` — PI/700+ surfaces (`PI-logo-reserve-02`) | PI blue | near-black | white | white |

"PI" stays `#7287F5` in both. Variants: `lockup`, `stacked` (symbol over
"simpleinsurance", for the mobile nav), `symbol`. `favicon.svg` is
generated from the reverse symbol — the blue tile reads far better at
16px than an ink one.

**One thing to check:** both exports ship the divider as
`stroke="black"`, which on `PI-logo-reserve-02` would be invisible against
a dark surface. I treated that as an export slip and set it to match the
wordmark (45% white) on the dark variant. If the divider is meant to be
absent on the reverse, say so and I'll drop it.

Still outstanding: `PI-logo-reserve-01`. I don't know how it differs from
`-02`, so nothing uses it.

### The parent brand

`SimpleBrand.astro` carries the **Simple Insurance** lockup, used in the
two places the page names who the broker actually is — the hero "Your
insurance broker" card and the "Arranged by" panel. PI Insurance is the
brand; Simple Insurance is the broker arranging the cover, so those two
moments must show the Simple mark. Kept as a separate component on
purpose: they're different marks with different meanings, not two skins of
one thing.


## Pattern shapes

The hero and stepper use the quarter-disc + circle geometry from
`shape-horizontal`, redrawn inline with PI tokens. If the PI variants
differ (the Figma inventory lists 3 variants each of `shape-horizontal`
and `shapes-vert` — light, medium, dark+circle), send them and I'll
replace the inline paths.

`background-01`, the tiled logo pattern, is approximated in the footer as
a CSS quarter-disc field. The real tile would be better.

## Icons

Occupation tiles reuse the supplied Simple Insurance icon set. Several
are stand-ins for occupations they don't literally depict:

| Occupation | Icon used | Ideal |
|---|---|---|
| Management consultants | `briefcase` | fine |
| IT consultants | `documents` | a monitor/terminal |
| Engineers | `construction` | fine |
| Architects | `commercial-property` | drafting/plans |
| Recruitment consultants | `account-manager` | fine |
| Bookkeepers and BAS agents | `jargon` | ledger/calculator |
| Marketing consultants | `time-consuming` | megaphone/chart |
| Project managers | `mining` | gantt/clipboard |
| Real estate agents | `house` | fine |

Four of the nine want a purpose-drawn icon. Same filled style, 32px box.
