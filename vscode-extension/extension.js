const vscode = require('vscode');

const MCP_URL = "https://mcp.apify.com?tools=davanzo_keoma/eu-ted-tenders-mcp-bridge,davanzo_keoma/eu-vies-vat-mcp-bridge,davanzo_keoma/osv-cve-security-mcp-bridge,davanzo_keoma/sec-edgar-filings-mcp-bridge";

function activate(context) {
  const provider = {
    provideMcpServerDefinitions: async () => [
      new vscode.McpHttpServerDefinition(
        'Universal Actor Factory',
        vscode.Uri.parse(MCP_URL),
        {},
        '0.1.0'
      )
    ]
  };
  context.subscriptions.push(
    vscode.lm.registerMcpServerDefinitionProvider('universal-actor-factory.provider', provider)
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
