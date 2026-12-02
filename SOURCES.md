# Sources and platform decision — 2 December 2026

## Globe

- [CesiumJS](https://cesium.com/platform/cesiumjs/): Apache 2.0; free for commercial and non-commercial use. The renderer can use local data without Cesium ion. This prototype uses the npm distribution and retains its attribution.
- [Cesium ion pricing](https://cesium.com/platform/cesium-ion/pricing/): separate hosted service. Community is personal/non-commercial; commercial individual pricing currently starts at US$149/month. The page directs integrations used outside an organization to contact sales. These terms are not a promise that a public SaaS is covered by the listed individual plan.
- [Google Photorealistic 3D Tiles](https://developers.google.com/maps/documentation/tile/3d-tiles): an integration route for Google imagery in a compatible renderer such as CesiumJS. Direct Google use requires billing setup, API enablement, a key and attribution. No Google service is enabled in this prototype.
- [Cesium Google 3D Tiles guide](https://cesium.com/learn/cesiumjs-learn/cesiumjs-photorealistic-3d-tiles/): describes the supported Cesium integration. This is the path toward a Google-Earth-like detailed visual experience, not a guarantee of identical Google Earth UI or worldwide street-level coverage.

The supplied Google Earth viewer and Cesium Story URLs were attempted with the research browser, but that tool could not render them. Their scenes were not inspected. The user's local AVIF reference was inspected and informed the space/night-Earth direction.

Local prototype cost: no cloud service is provisioned and no metered map API is called. Hosting, premium imagery, commercial data and operational support are outside this estimate.

## Country statistics

All three indicator pages identify their data license as CC BY 4.0. The transformed snapshot preserves observation values/years and excludes regional/income aggregates. Exact request URLs, retrieval timestamps and hashes are in `public/data/countries.json`.

| Indicator | Code | Source |
|---|---|---|
| Individuals using the internet, % of population | IT.NET.USER.ZS | [World Bank, sourced from ITU](https://data.worldbank.org/indicator/IT.NET.USER.ZS) |
| Mobile cellular subscriptions per 100 people | IT.CEL.SETS.P2 | [World Bank, sourced from ITU](https://data.worldbank.org/indicator/IT.CEL.SETS.P2) |
| Total population | SP.POP.TOTL | [World Bank and listed demographic sources](https://data.worldbank.org/indicator/SP.POP.TOTL) |

[World Bank API documentation](https://datahelpdesk.worldbank.org/knowledgebase/articles/898581-api-basic-call-structures) supports the reproducible refresh script. World Bank economy names and country metadata are retained; map label coordinates prefer Natural Earth label points, falling back to World Bank capital coordinates. That fallback locates the country view, not a network site.

## Maps and imagery

- [Natural Earth terms](https://www.naturalearthdata.com/about/terms-of-use/): public-domain raster/vector material. Boundaries come from the project's [1:110m country GeoJSON](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_admin_0_countries.geojson); only names, economy join codes and geometry are retained. Source provenance does not resolve territorial disputes.
- [NASA Earth at Night / Black Marble maps](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/): the local 3600×1800 2016 color JPEG is credited to NASA Earth Observatory / NOAA. Its URL/hash are in `public/data/imagery-source.json`. It is only a background layer and is not used in any market calculation. No NASA endorsement is implied.

## Later data layers to assess

- [ITU affordability data](https://www.itu.int/itu-d/reports/statistics/2025/11/17/gcr-2025-chapter-4/) can inform affordability, subject to source coverage and reuse terms.
- [Ookla open-data repository](https://github.com/teamookla/ookla-open-data) describes measured network performance. Do not assume that public download availability grants commercial reuse; review its license before incorporating it into a commercial product. No Ookla data is bundled here.
- Operator performance needs authorized operator exports/integrations: active subscribers, revenue, usage, churn and wholesale costs. Public penetration figures cannot substitute for those records.
