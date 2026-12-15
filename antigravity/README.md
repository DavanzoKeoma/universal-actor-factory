# Universal Actor Factory for Antigravity

MCP tools for EU TED tender search, EU VIES VAT validation, OSV package vulnerability checks, and SEC EDGAR filing lookup, running as Apify Actors under your own Apify account.

## Install from GitHub

```bash
agy plugin install https://github.com/DavanzoKeoma/universal-actor-factory
```

If your Antigravity version installs plugins from a subfolder, point it at the `antigravity/` folder of this repository, or copy `mcp_config.json` into `~/.gemini/config/mcp_config.json` (global) or `.agents/mcp_config.json` (workspace).

## Manual configuration

```json
{
  "mcpServers": {
    "universal-actor-factory": {
      "serverUrl": "https://mcp.apify.com?tools=davanzo_keoma/eu-ted-tenders-mcp-bridge,davanzo_keoma/eu-vies-vat-mcp-bridge,davanzo_keoma/osv-cve-security-mcp-bridge,davanzo_keoma/sec-edgar-filings-mcp-bridge"
    }
  }
}
```

Antigravity will ask you to sign in to Apify when the server first connects. Never commit an Apify token to a repository.
