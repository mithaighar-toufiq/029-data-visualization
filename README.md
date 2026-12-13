# #029 Data Visualization — Intermediate

Paste CSV data and get bar, line, and pie charts plus real statistics — computed locally, nothing uploaded.

## Features
- CSV input (`label,value` per line) with header-row auto-detection, ₹/$/% tolerated in values, extra columns ignored, and per-line error messages for malformed rows.
- Three canvas chart types: bar (handles negatives), line, and pie (with % labels; negatives produce a clear warning instead of a broken chart).
- Statistics: count, sum, mean, median, min/max, standard deviation; data table with each row's share of total; colour legend; text summary of the chart for accessibility.
- Sort-by-value toggle; three labelled sample datasets (monthly sales, subject marks, monthly expenses in ₹).
- Your CSV persists in `localStorage` and reloads on open; clear button and empty state included.

## How to run
Open `index.html` in any browser (works from `file://`). No server or internet needed.

## Tech
One self-contained HTML file: inline CSS, vanilla JavaScript, canvas charts drawn from scratch, inline SVG logo, `localStorage` only. No chart library, CDN, external assets, APIs, or network calls.

## Honest limits
- One numeric series only (label + value); multi-series CSV, dates-as-axis, and quoted commas inside labels are not supported.
- Pie share uses the raw sum, so negative values make shares meaningless — the app warns rather than hiding this.
- Very long label lists will crowd the axis (labels truncate to 9 characters on the chart; full labels remain in the table/legend).

Built by MITHAIGHAR TOUFIQ
