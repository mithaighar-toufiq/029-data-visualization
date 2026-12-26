<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:050807,50:0a2e22,100:2dffb3&height=220&section=header&text=029%20DATA%20VISUALIZATION%20%E2%80%94%20INTERMEDIATE&fontSize=52&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Paste%20CSV%2C%20get%20charts%20and%20statistics%20locally&descAlignY=60&descSize=16" width="100%"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=20&duration=2200&pause=600&color=2DFFB3&center=true&vCenter=true&width=760&lines=Sort-by-value%20toggle%3B%20three%20labelled%20sample%20datasets%20%28monthl;Your%20CSV%20persists%20in%20localStorage%20and%20reloads%20on%20open%3B%20clear)](https://github.com/mithaighar-toufiq/029-data-visualization)

![Language](https://img.shields.io/badge/JavaScript-2dffb3?style=for-the-badge)
![Stars](https://img.shields.io/github/stars/mithaighar-toufiq/029-data-visualization?style=for-the-badge&color=ffd700)
![Built by](https://img.shields.io/badge/Built%20by-MITHAIGHAR%20TOUFIQ-black?style=for-the-badge)

</div>

---

Paste CSV, get charts and statistics locally

## Features

| Feature | Details |
|---|---|
| **Feature** | Sort-by-value toggle; three labelled sample datasets (monthly sales, subject marks, monthly expenses in ₹). |
| **Feature** | Your CSV persists in localStorage and reloads on open; clear button and empty state included. |

## How It Works

```mermaid
flowchart LR
    A[User] --> B[029 Data Visualization — Intermediate]
    B --> C[Core Features]
    C --> D[Result]
```

---

## Project Details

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

---

<div align="center">

### Built by MITHAIGHAR TOUFIQ

Founder, TOUSI — Agentic AI Ecosystem

[GitHub](https://github.com/mithaighar-toufiq) · [X](https://x.com/Toufiq_ts)

</div>
