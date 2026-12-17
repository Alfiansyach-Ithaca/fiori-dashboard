# Fiori Dashboard

A starter sales dashboard in the SAP Fiori (Horizon) design language, built with
[Vite](https://vite.dev), React and [UI5 Web Components for React](https://ui5.github.io/webcomponents-react/).

It includes KPI cards, a revenue line chart, an order-status donut, a sales-by-region bar chart
and an orders table. It follows the system's light or dark setting, and the button in the
top bar switches theme.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Make it yours

- **Data:** everything shown comes from `src/data.js`. Replace it with calls to your API
  (an SAP OData service, for example).
- **Layout:** `src/App.jsx` holds the page, and `src/App.css` holds the grid.
- **Theme:** `src/theme.js` picks `sap_horizon` or `sap_horizon_dark`.

## Deploy

The repo is linked to Vercel. Every push to `main` deploys to production, and every other
branch or pull request gets its own preview URL.
