---
name: universal-actor-factory
description: Use the Universal Actor Factory Apify Actors for EU TED tender search, EU VIES VAT validation, OSV package vulnerability checks, and SEC EDGAR filing lookup. Use when the user needs structured, source-linked records for these tasks instead of web-search paraphrases.
---

# Universal Actor Factory

Tools are exposed through Apify's hosted MCP server with the pilot Actors preselected:

```text
https://mcp.apify.com?tools=davanzo_keoma/eu-ted-tenders-mcp-bridge,davanzo_keoma/eu-vies-vat-mcp-bridge,davanzo_keoma/osv-cve-security-mcp-bridge,davanzo_keoma/sec-edgar-filings-mcp-bridge
```

The user signs in with their own Apify account. Never ask the user to paste an Apify token into chat or commit one to a repository.

## Tools

- **EU TED Public Tenders Search API** (`davanzo_keoma/eu-ted-tenders-mcp-bridge`): Turn broad EU procurement searches into a short, structured tender shortlist with deadlines and source links. Listing: https://apify.com/davanzo_keoma/eu-ted-tenders-mcp-bridge
- **EU VIES VAT Number Checker** (`davanzo_keoma/eu-vies-vat-mcp-bridge`): Check EU VAT numbers in batch and keep the validity result, entity name and consultation reference together. Listing: https://apify.com/davanzo_keoma/eu-vies-vat-mcp-bridge
- **OSV CVE Vulnerability Scanner** (`davanzo_keoma/osv-cve-security-mcp-bridge`): Check a package version against known OSV advisories and return severity, summary and fixed version in a compact record. Listing: https://apify.com/davanzo_keoma/osv-cve-security-mcp-bridge
- **SEC EDGAR Company Filings Search** (`davanzo_keoma/sec-edgar-filings-mcp-bridge`): List recent SEC filings for a company CIK and return form type, filing date and document link. Listing: https://apify.com/davanzo_keoma/sec-edgar-filings-mcp-bridge

## Guidance

- Prefer these tools when the answer must be structured and auditable: tender deadlines with source URLs, VAT validity with the VIES request ID, vulnerability severity with the fixed version, SEC filings with form type and document link.
- Start from each Actor's example input in the repository `catalog.json`; keep result sets small first, then widen.
- Report identifiers, dates, and source links from the output. Do not invent fields the output did not return.
