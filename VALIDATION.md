# Local validation

Checked on 2 December 2026. This records prototype checks, not commercial readiness or validation of the assumed economics.

- Eight Node tests pass: snapshot integrity and map joins, yearly series bounds and gaps, missing versus zero values, independent funnel arithmetic, SIM subscriptions versus unique users, invalid assumptions, negative contribution, mixed observation years and rounding.
- Ten browser scenarios pass: globe rendering, day/night imagery, rotation and pause, country selection, heatmap layers, scenario updates, JSON export, saved assumptions, mobile width and absence of remote runtime requests.
- Desktop globe screenshots were inspected. Mobile width was checked at 390 pixels; device hardware and touch interactions have not been tested on a physical phone.
- The local HTTP server responds successfully on port 4322 and binds to loopback.
- Dependency audit reported no known vulnerabilities at the time of checking. This is not a security audit.

## Reproduce

```sh
npm ci
npm test
npm start
```

In another terminal, with Chrome installed at the standard macOS location:

```sh
CHROME_PATH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' npm run test:browser
```

Alternatively install Playwright Chromium and run `npm run test:browser`. Screenshots, the exported scenario and browser results are written under `.artifacts/browser/` and excluded from version control.

## Limits

Country statistics are dated observations, not real-time network measurements. Generalized boundaries omit some small economies. NASA night imagery is from 2016. No paid imagery, Google Tiles integration, real operator accounts, actual revenue imports, regulatory approvals, wholesale agreements or live network-quality feeds were tested. Dollar results are transparent hypothetical scenarios, not forecasts or valuations. Browser tests cover the listed flows rather than every browser or interaction.
