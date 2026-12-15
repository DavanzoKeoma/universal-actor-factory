# universal-actor-factory-mcp

Stdio MCP server exposing four Universal Actor Factory tools, running as Apify Actors under your own Apify account:

- `eu-ted-tenders-mcp-bridge` — EU TED public tender search
- `eu-vies-vat-mcp-bridge` — EU VIES VAT validation
- `osv-cve-security-mcp-bridge` — OSV package vulnerability scan
- `sec-edgar-filings-mcp-bridge` — SEC EDGAR filing lookup

## Usage

Set `APIFY_TOKEN` in the MCP client configuration (never commit it), then run:

```bash
npx universal-actor-factory-mcp
```

Generic MCP client configuration:

```json
{
  "mcpServers": {
    "universal-actor-factory": {
      "command": "npx",
      "args": ["-y", "universal-actor-factory-mcp"],
      "env": { "APIFY_TOKEN": "your-apify-token" }
    }
  }
}
```
