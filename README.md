# Power BI Executive Trust Monitor

Power BI Executive Trust Monitor is a Kinetic Gain platform-signal repo for **Power BI**. It turns synthetic bi trust and reporting signals into a board-ready view of exposure, savings, investment priority, and the story leaders can tell.

## Board question

> Which Power BI executive reports are stale, under-owned, or unsafe for board distribution?

## What it scores

- **Board dashboard stale refresh** — freshness; owner: BI platform; next action: Block board export until refresh and owner proof pass
- **Gateway pressure on finance model** — reliability; owner: Analytics engineering; next action: Tune gateway and model refresh schedule
- **Uncertified semantic model** — trust; owner: Data governance; next action: Certify model and attach metric definition evidence

## Run locally

`ash
npm test
npm start
npm start -- --json
`

## Example output

`	ext
# Power BI Executive Trust Monitor
Power BI: watch posture, risk score from synthetic signals, recoverable or protected value surfaced for executive review.
`

## Data posture

This repo uses synthetic demonstration data only. It does not connect to live Power BI tenants, export customer records, or store credentials.

## Portfolio connection

- Platform signal: $(System.Collections.Hashtable.Platform)
- Domain: $(System.Collections.Hashtable.Domain)
- Live surface family: [https://powerbi.kineticgain.com/](https://powerbi.kineticgain.com/)
- Apex: [https://kineticgain.com/](https://kineticgain.com/)
- Portfolio: [https://portfolio.kineticgain.com/](https://portfolio.kineticgain.com/)
