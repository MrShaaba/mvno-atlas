# MVNO Atlas

A separate local telecom market-intelligence prototype, informed by the user's telecom venture research. It combines a rotating CesiumJS globe, attributable country-level statistics and explicitly hypothetical MVNO economics. The original telecom venture and PwC research folders remain untouched.

## Run locally

Use Node.js 22 or later. From this folder:

```sh
npm ci
npm start
```

Open http://localhost:4322. The server binds to loopback. No Cesium ion token, Google Maps key, cloud deployment or paid API is required for this version. Package installation and optional data refresh use the internet; normal application rendering uses local assets. This is a local prototype, not a hosted multi-user product.

## Data and interpretation

The snapshot contains 217 World Bank economies, excluding aggregates. Internet-use observations are present for 207; mobile subscriptions for 210; population for 217. Each metric uses its latest non-null observation within 2016–2025 and carries its own year. The snapshot was retrieved on 2 December 2026. Latest observation years can differ between countries and indicators; the map is not a synchronized real-time feed.

- **Internet use:** individuals using the internet, percentage of population. This includes access through different devices; it is not mobile internet coverage.
- **Mobile teledensity:** mobile cellular subscriptions per 100 people. Multiple SIMs mean values may exceed 100. This is not a count of distinct customers.
- **Population:** total population, used only as a broad market denominator.
- **Scenario dollars:** annualized revenue under the user-entered assumptions. It is neither measured operator revenue nor enterprise valuation.

Natural Earth 1:110m boundaries contain 177 features, 169 matched to World Bank economy codes. Small economies can be searchable without a visible polygon. Unmatched territories and missing statistics stay unknown. These generalized boundaries are for visualization, not legal or licensing decisions. No artificial local heat grid is interpolated from national data.

The NASA Black Marble **2016** night texture is a visual basemap, not current imagery or a proxy for telecom demand. The supplied AVIF was viewed as a visual reference and is not redistributed.

## Scenario equations

```text
connected-population proxy = population × internet-use percentage
target segment             = connected-population proxy × target-segment percentage
modeled subscribers        = floor(target segment × assumed capture percentage)
monthly revenue            = modeled subscribers × monthly ARPU
annualized revenue         = monthly revenue × 12
monthly contribution       = subscribers × (ARPU − variable cost per subscriber)
modeled monthly surplus    = monthly contribution − entered fixed monthly cost
break-even subscribers     = ceil(fixed cost / positive unit contribution)
```

Default assumptions are illustrative USD inputs, not benchmarks: target segment 10%, capture 1%, ARPU $10/month, variable cost $7/line/month and fixed cost $10,000/month. Applying the same assumptions across countries is a sensitivity comparison, not evidence that those economics are attainable everywhere. No currency conversion is performed.

This funnel omits churn, acquisition cost, financing, capex, licensing, tax and the timing of subscriber growth. It does not prove wholesale access, affordability, coverage, distribution access or demand. Internet users include people outside any plausible customer segment. A negative contribution is preserved; break-even is unavailable where unit contribution is not positive. Missing population or internet data produces no estimate.

The older telecom venture model contains a richer corridor-specific monthly scenario structure. Its approximate inputs and conclusions have not been adopted as verified global facts here. Actual operator performance, network speed/latency, affordability, host-access evidence and corridor economics remain future layers.

## Refresh and verify

```sh
python3 scripts/refresh-data.py
npm test
```

Refresh downloads official World Bank API data and Natural Earth boundaries, records source URLs and SHA-256 hashes, and replaces the local snapshot only after all downloads parse successfully. It does not silently fill gaps. Browser validation instructions and observed results are in `VALIDATION.md`.

See [SOURCES.md](SOURCES.md) for data/imagery attribution and platform choices. This is AI-assisted personal development; no project-program approval is asserted.
