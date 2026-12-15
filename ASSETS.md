# Assets needed

Everything in `public/images/` is a PI-blue placeholder. Drop real files
in at these exact names and nothing else needs changing.

| File | Used in | Size | Notes |
|---|---|---|---|
| `hero-project-manager.jpg` | Hero broker figure | 1800×1200 | Live site alt: "A project manager in a collared shirt and hi-vis vest checking plans on a tablet at a building site" |
| `step-occupation.jpg` | How it works — step 01 | 900×1000 | Portrait |
| `step-enquiry.jpg` | How it works — step 02 | 900×1000 | Portrait |
| `step-call.jpg` | How it works — step 03 | 900×1000 | Portrait |
| `broker-alex.jpg` | Talk to a broker | 1920×1080 | Sits under a heavy scrim; a darker frame suits it |
| `og-card.jpg` | Social share | 1200×630 | |
| `favicon.svg` | Browser tab | — | Currently a typeset "PI" on brand blue |

## Logo

`src/components/Brand.astro` uses the **real** Simple symbol paths, but
the "PI insurance" wordmark is set in Manrope rather than outlined,
because figma.com is unreachable from the build environment.

Export these from `logo-final` and I'll swap them in:

- `PI-logo-white` (1783:1228)
- `PI-logo-reserve-01` (1783:1260)
- `PI-logo-reserve-02` (1783:1290)
- `simple-icon-PI` (1783:1349) and `simple-icon-PI-reserve` (1783:1348)

Export as SVG with "Include 'id' attribute" off. Don't worry about
colour — fills get stripped on import and mapped to `currentColor` so one
file works on both light and dark surfaces.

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
