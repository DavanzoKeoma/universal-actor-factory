# Universal Actor Factory

[![DavanzoKeoma/universal-actor-factory MCP server](https://glama.ai/mcp/servers/DavanzoKeoma/universal-actor-factory/badges/score.svg)](https://glama.ai/mcp/servers/DavanzoKeoma/universal-actor-factory)

[![Universal Actor Factory — listed on Serverdex](https://serverdex.io/brand/badge.svg)](https://serverdex.io/server/io-github-davanzokeoma-universal-actor-factory?utm_source=badge)

Structured data tools for AI agents and automation workflows, published as Apify Actors by `davanzo_keoma`. This repository is the public catalogue and MCP configuration bundle. The Actors themselves run on Apify under your own Apify account; signing in to Apify is required to run them.

Install the local MCP server with `npx universal-actor-factory-mcp` (stdio, requires your own `APIFY_TOKEN`), or get the [VS Code extension](https://marketplace.visualstudio.com/items?itemName=keomadavanzo.universal-actor-factory). Also listed on [Glama](https://glama.ai/mcp/servers/DavanzoKeoma/universal-actor-factory) and the official MCP Registry as `io.github.DavanzoKeoma/universal-actor-factory`.

**Pricing, transparent:** every Actor costs $0.02 per start + $0.002 per primary event (for example, 10 results ≈ $0.04 total). Apify Store plan discounts apply automatically: Bronze −10%, Silver −20%, Gold −30%. You pay Apify directly under your own account; there is no separate subscription for this repository.

## Start with the pilot set

| Tool | What it does | Apify listing |
|---|---|---|
| EU TED Public Tenders Search API | Turn broad EU procurement searches into a short, structured tender shortlist with deadlines and source links. | [eu-ted-tenders-mcp-bridge](https://apify.com/davanzo_keoma/eu-ted-tenders-mcp-bridge) |
| EU VIES VAT Number Checker | Check EU VAT numbers in batch and keep the validity result, entity name and consultation reference together. | [eu-vies-vat-mcp-bridge](https://apify.com/davanzo_keoma/eu-vies-vat-mcp-bridge) |
| OSV CVE Vulnerability Scanner | Check a package version against known OSV advisories and return severity, summary and fixed version in a compact record. | [osv-cve-security-mcp-bridge](https://apify.com/davanzo_keoma/osv-cve-security-mcp-bridge) |
| SEC EDGAR Company Filings Search | List recent SEC filings for a company CIK and return form type, filing date and document link. | [sec-edgar-filings-mcp-bridge](https://apify.com/davanzo_keoma/sec-edgar-filings-mcp-bridge) |

## Connect via MCP

Use Apify's hosted MCP server with the four pilot Actors preselected as tools:

```text
https://mcp.apify.com?tools=davanzo_keoma/eu-ted-tenders-mcp-bridge,davanzo_keoma/eu-vies-vat-mcp-bridge,davanzo_keoma/osv-cve-security-mcp-bridge,davanzo_keoma/sec-edgar-filings-mcp-bridge
```

Generic MCP client configuration:

```json
{
  "mcpServers": {
    "universal-actor-factory": {
      "url": "https://mcp.apify.com?tools=davanzo_keoma/eu-ted-tenders-mcp-bridge,davanzo_keoma/eu-vies-vat-mcp-bridge,davanzo_keoma/osv-cve-security-mcp-bridge,davanzo_keoma/sec-edgar-filings-mcp-bridge"
    }
  }
}
```

Your MCP client will ask you to sign in to Apify (OAuth) or to provide your own Apify API token through the client's own secure settings. Never commit a token to a repository or paste it into shared configuration files.

Ready-made examples are in [`examples/`](examples/): generic MCP, VS Code, and Cursor. This repository also ships as a Cursor plugin (`.cursor-plugin/plugin.json` + `mcp.json` + skill).

For n8n and Make, use the Apify integration in your workflow platform and select the Actor by name from the catalogue below; each listing documents its input schema and an example input you can copy.

## Full catalogue (16 Actors)

| Tool | Outcome | Listing |
|---|---|---|
| EU TED Public Tenders Search API | Turn broad EU procurement searches into a short, structured tender shortlist with deadlines and source links. | [eu-ted-tenders-mcp-bridge](https://apify.com/davanzo_keoma/eu-ted-tenders-mcp-bridge) |
| EU VIES VAT Number Checker | Check EU VAT numbers in batch and keep the validity result, entity name and consultation reference together. | [eu-vies-vat-mcp-bridge](https://apify.com/davanzo_keoma/eu-vies-vat-mcp-bridge) |
| Loan Amortization Calculator API | Generate loan and mortgage schedule rows with repeatable arithmetic instead of asking a language model to calculate them. | [mcp-financial-amortization-engine](https://apify.com/davanzo_keoma/mcp-financial-amortization-engine) |
| ECB Exchange Rates & Currency Converter | Convert one amount into several target currencies and keep the rate date attached to every result. | [ecb-fx-rates-mcp-bridge](https://apify.com/davanzo_keoma/ecb-fx-rates-mcp-bridge) |
| OSV CVE Vulnerability Scanner | Check a package version against known OSV advisories and return severity, summary and fixed version in a compact record. | [osv-cve-security-mcp-bridge](https://apify.com/davanzo_keoma/osv-cve-security-mcp-bridge) |
| npm & PyPI Package Version Checker | Check the latest version, license and registry link for npm and PyPI packages in one structured batch. | [npm-pypi-package-intel-bridge](https://apify.com/davanzo_keoma/npm-pypi-package-intel-bridge) |
| SaaS Unit Economics Calculator | Compare SaaS scenarios with repeatable LTV/CAC, payback and Rule of 40 calculations. | [mcp-saas-unit-economics-engine](https://apify.com/davanzo_keoma/mcp-saas-unit-economics-engine) |
| Open-Meteo Weather Forecast API | Get daily forecast rows by coordinates, with location and date attached to temperature and precipitation values. | [open-meteo-climate-mcp-bridge](https://apify.com/davanzo_keoma/open-meteo-climate-mcp-bridge) |
| GLEIF LEI Company Lookup | Resolve legal entities by exact LEI, legal name or country and return status and jurisdiction in a compact record. | [gleif-lei-entity-mcp-bridge](https://apify.com/davanzo_keoma/gleif-lei-entity-mcp-bridge) |
| SEO Keyword Intent & Cluster Tool | Group related keywords by search intent and topical similarity so content planning starts from clusters, not a flat list. | [mcp-seo-keyword-intent-clusterer](https://apify.com/davanzo_keoma/mcp-seo-keyword-intent-clusterer) |
| SEC EDGAR Company Filings Search | List recent SEC filings for a company CIK and return form type, filing date and document link. | [sec-edgar-filings-mcp-bridge](https://apify.com/davanzo_keoma/sec-edgar-filings-mcp-bridge) |
| Crossref DOI & Research Paper Search | Search scholarly works by topic or resolve an exact DOI into title, year and source link. | [crossref-doi-research-mcp-bridge](https://apify.com/davanzo_keoma/crossref-doi-research-mcp-bridge) |
| EU VAT Invoice Calculator & Reconciler | Reconcile EU invoice lines from net or gross amounts with integer-cent arithmetic and explicit country logic in extended mode. | [mcp-eu-vat-invoice-reconciler](https://apify.com/davanzo_keoma/mcp-eu-vat-invoice-reconciler) |
| Open Food Facts Barcode Lookup | Resolve product barcodes into product name, brand and Nutri-Score records for catalogue enrichment. | [openfoodfacts-gtin-mcp-bridge](https://apify.com/davanzo_keoma/openfoodfacts-gtin-mcp-bridge) |
| Eurostat Inflation & EU Statistics API | Query Eurostat observations by dataset, geography and period, with the unit kept beside the value. | [eurostat-open-stats-mcp-bridge](https://apify.com/davanzo_keoma/eurostat-open-stats-mcp-bridge) |
| Cron Schedule & SLA Error Budget Planner | Validate five-field cron expressions, calculate the next run and translate SLA targets into error-budget minutes. | [mcp-cron-sla-schedule-planner](https://apify.com/davanzo_keoma/mcp-cron-sla-schedule-planner) |

Machine-readable catalogue: [`catalog.json`](catalog.json). Channel-by-channel status: [`SATELLITES.md`](SATELLITES.md).

## How it works

Each Actor validates its input, calls the authoritative public source or runs a deterministic calculation, and returns compact structured records (a few essential fields by default, more in extended mode where supported). Outputs keep source links, dates, and identifiers attached so an agent or workflow can cite and audit the result instead of trusting a paraphrase.

## Licence

The configuration, documentation, and skill in this repository are MIT-licensed (see [`LICENSE`](LICENSE)). The Actors run on Apify; their use is governed by the terms shown on each Apify listing.

## Author

Keoma Davanzo — Apify: [`davanzo_keoma`](https://apify.com/davanzo_keoma)
