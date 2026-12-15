# Make scenario: EU TED Tender Monitor

Build a Make scenario with an HTTP **Make a request** module:

- Method: `POST`
- URL: `https://api.apify.com/v2/acts/davanzo_keoma~eu-ted-tenders-mcp-bridge/run-sync-get-dataset-items`
- Headers: `Authorization: Bearer YOUR_APIFY_TOKEN`, `Content-Type: application/json`
- Body (raw JSON): `{"keywords": "software", "buyerCountries": ["ITA", "DEU", "FRA"], "cpvCodes": [], "formType": "competition", "preferredLanguage": "eng", "maxItems": 10, "mcp_compact_mode": true, "chunkSize": 10}`

Parse the JSON response, iterate the tender records, and route title, deadline and source URL to Slack, email or Google Sheets. Store the Apify token only in Make's connection/keychain, never in a shared blueprint.
