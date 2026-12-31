# Value at Risk Estimator

**Estimate parametric portfolio Value at Risk from portfolio value, daily volatility, a supplied z-score, and a holding horizon.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-16a34a?style=for-the-badge)](https://shimrana00-ux.github.io/value-at-risk-estimator/)
[![Free](https://img.shields.io/badge/Free-Open%20Access-0b3d2e?style=for-the-badge)](https://shimrana00-ux.github.io/value-at-risk-estimator/)
[![MIT](https://img.shields.io/badge/License-MIT-111827?style=for-the-badge)](LICENSE)

**[▶ Open the VaR estimator](https://shimrana00-ux.github.io/value-at-risk-estimator/)**

## Inputs

- Portfolio market value in dollars
- Daily volatility as a percentage
- One-tailed z-score
- Holding horizon in trading days (1–252)

## Formula

`VaR = portfolio value × (daily volatility / 100) × z-score × sqrt(horizon days)`

The tool also displays VaR as a percentage of portfolio value. For reference, z ≈ 1.645 corresponds to a 95% one-tailed normal quantile and z ≈ 2.326 to 99%.

## Important limitations

This is a parametric normal-distribution approximation. It assumes normally distributed returns and square-root-of-time scaling. It does not model fat tails, skew, volatility clustering, jumps, liquidity, correlations across holdings, changing exposures, or non-linear derivatives. The horizon scaling may be inappropriate when these assumptions fail. VaR is not the maximum possible loss and does not describe how severe losses may be beyond the selected quantile.

## Run locally

Open `index.html` in a modern browser. The calculator runs client-side and requires no account or API key.

## Part of Eleanor Ridge

Browse the [Eleanor Ridge portfolio](https://shimrana00-ux.github.io/apex-stack/portfolio/).

## License

MIT — see [LICENSE](LICENSE).
