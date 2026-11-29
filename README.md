# DOE Solutions — STAT-530

A static website for the course **STAT-530-01 Design and Analysis of Experiments** (KFUPM, Dr. Muhammad Riaz). It has worked solutions to textbook problems, an interactive solver for your own data, and a Papers section that re-analyses published experiments. There is no server and no build step: open `index.html` or host the folder on GitHub Pages.

## What is on the site

| Section | Pages | What it does |
|---|---|---|
| Interactive solver | `interactive solver.html`, `chapter 2.html` to `chapter 6.html` | Enter your own numbers for the textbook designs (comparisons, one-way ANOVA, blocking, factorials, 2^k) and get the analysis. |
| Upload your own data | `upload solver.html` | Upload a CSV. The app detects the design, runs the analysis, checks the assumptions and builds a step-by-step report. |
| Textbook solver | `textbook solver.html`, `textbook chapter 2.html` to `textbook chapter 6.html`, `textbook chapter 14.html` | Worked solutions to the textbook problems, one step at a time. The numbers come from R runs. |
| Papers | `papers.html` | Nine published experiments, each with its data, the paper's analysis, the design, the differences from our approach, and a button that sends the data to the upload solver. |

## Designs the upload solver covers

Completely randomized (one-way), randomized block, two-way and three-way factorial, factorial with blocks, 2^k factorial (replicated and unreplicated), split plot (whole-plot and subplot errors), and two-level screening designs such as Plackett–Burman. It also reports Tukey, LSD and other comparisons, and residual checks (Shapiro–Wilk, Levene, Breusch–Pagan, Durbin–Watson).

It does not fit response-surface models (Box–Behnken, central composite) or non-linear models.

## Papers page

Each paper has five parts: data, the paper's analysis, design followed, differences from our approach, and an "Analyze" button.

| Paper | Design | Solver button |
|---|---|---|
| Fashanu et al. 2019, SLM 304L steel | 3 × 3 factorial, 3 replicates | Yield strength, flow stress |
| Ahmad and Alghamdi 2014, concrete | 3³ factorial (27 averages) | Compressive strength |
| Şimşek et al. 2013, concrete | 2⁴ factorial, 2 replicates | Slump flow, strength |
| Meng et al. 2020, rice | Split plot, two years | Grain yield |
| Islam et al. 2022, mungbean | One-way CRD | 12 traits (data rebuilt from means ± SE) |
| Oğuz et al. 2023, wheat seed priming | CRD or RCBD (paper says both) | 7 traits, plus grain yield with blocks |
| Tekle et al. 2024, tef | Split plot, two years | Grain yield |
| Villanueva et al. 2022, aquaponics | 2³ factorial, 2 replicates | Tilapia length, lettuce height |
| Huang et al. 2022, hawthorn flavonoids | Plackett–Burman and Box–Behnken | Plackett–Burman data only |

How a button works: the link `upload solver.html#paper=<id>` loads `window.PAPERS[id]` from `papers-data.js`, fills the data, the factor roles and a short problem statement, and runs the analysis.

Notes on the data:

- The mungbean rows are rebuilt from the published means and standard errors, because the pot values are not published. ANOVA and LSD match the paper, but the residual checks mean nothing for those rows. The page says this.
- The Box–Behnken data of the hawthorn paper are shown and can be downloaded, but they cannot be analysed in the solver.
- The rice file gives much larger F-values than the paper. Check its origin before quoting the numbers.

## Files

| File | Purpose |
|---|---|
| `index.html` | Home page with the three sections. |
| `nav.js` | Top menu with the dropdown lists of chapters. Add a new page here. |
| `upload solver.html` | The single-file upload app (HTML, CSS and JavaScript). |
| `papers.html` | The Papers page. |
| `papers-data.js` | The paper datasets and the role presets used by the buttons (`window.PAPERS`). |
| `textbook chapter N.html` | Worked solutions for chapter N. Chapter 14 is the split-plot chapter. |
| `chapter N.html`, `interactive solver.html` | The interactive calculators. |
| `ch6_helpers.R`, `c14_helpers.R` | R helper functions used to produce the Chapter 6 and Chapter 14 solutions. |

External libraries (loaded from a CDN): jStat for the distributions and Plotly for the plots. The pages need an internet connection for these.

## Run it locally

```
cd doe-solutions-site
python3 -m http.server 8000
```

Open `http://localhost:8000`. Opening the files by double-click also works for most pages, but the paper buttons are most reliable through a local server or GitHub Pages.

## How to add things

**A new paper.** Add its CSV and a preset (file label, problem statement, and a role for each column: `fac`, `resp`, `blk`, `wp`, `ign`, `ord`) to `papers-data.js`. Then add a `<template id="...">` section to `papers.html` with the five parts, and a row in the overview table. One preset analyses one response; set other responses to `ign`.

**A new textbook chapter.** Copy an existing `textbook chapter N.html`, add its card to `textbook solver.html` and `index.html`, and add the chapter to the `T` list in `nav.js`.

**A new menu link.** Edit the `I` (interactive) or `T` (textbook) lists in `nav.js`.

## Known limits

- Some images in `textbook chapter 6.html` are missing.
- The upload solver analyses one response at a time.
- Randomization and run order are only tested when a run-order column is given.

## Credits

Textbook: Montgomery, *Design and Analysis of Experiments*. Course: STAT-530-01, KFUPM. Site by Muhammed Nazmul Arefin.
