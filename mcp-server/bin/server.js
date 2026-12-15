#!/usr/bin/env node
const readline = require('node:readline');
const TOOLS = [
  {
    "name": "eu-ted-tenders-mcp-bridge",
    "slug": "eu-ted-tenders-mcp-bridge",
    "description": "Search EU TED public procurement notices by keyword, buyer country, CPV and form type. Default output returns notice ID, title, deadline and source URL for B2B tender monitoring, n8n, Make and AI agents.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "keywords": {
          "type": "string",
          "description": "Example: \"software\""
        },
        "buyerCountries": {
          "type": "array",
          "description": "Example: [\"ITA\", \"DEU\", \"FRA\"]"
        },
        "cpvCodes": {
          "type": "array",
          "description": "Example: []"
        },
        "formType": {
          "type": "string",
          "description": "Example: \"competition\""
        },
        "preferredLanguage": {
          "type": "string",
          "description": "Example: \"eng\""
        },
        "maxItems": {
          "type": "number",
          "description": "Example: 10"
        },
        "mcp_compact_mode": {
          "type": "boolean",
          "description": "Example: true"
        },
        "chunkSize": {
          "type": "number",
          "description": "Example: 10"
        }
      },
      "additionalProperties": true
    },
    "example": {
      "keywords": "software",
      "buyerCountries": [
        "ITA",
        "DEU",
        "FRA"
      ],
      "cpvCodes": [],
      "formType": "competition",
      "preferredLanguage": "eng",
      "maxItems": 10,
      "mcp_compact_mode": true,
      "chunkSize": 10
    }
  },
  {
    "name": "eu-vies-vat-mcp-bridge",
    "slug": "eu-vies-vat-mcp-bridge",
    "description": "Validate EU VAT numbers through the European Commission VIES service for B2B onboarding, CRM and invoicing. Default output returns VAT ID, validity, entity name and request ID.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "vatNumbers": {
          "type": "array",
          "description": "Example: [\"ATU18522105\"]"
        },
        "mcp_compact_mode": {
          "type": "boolean",
          "description": "Example: true"
        },
        "chunkSize": {
          "type": "number",
          "description": "Example: 10"
        }
      },
      "additionalProperties": true
    },
    "example": {
      "vatNumbers": [
        "ATU18522105"
      ],
      "mcp_compact_mode": true,
      "chunkSize": 10
    }
  },
  {
    "name": "osv-cve-security-mcp-bridge",
    "slug": "osv-cve-security-mcp-bridge",
    "description": "Check npm, PyPI, Go, Maven, Cargo and NuGet package versions against OSV.dev. Default output returns vulnerability ID, severity, summary and fixed version for DevSecOps and CI workflows.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "ecosystem": {
          "type": "string",
          "description": "Example: \"npm\""
        },
        "packageName": {
          "type": "string",
          "description": "Example: \"lodash\""
        },
        "version": {
          "type": "string",
          "description": "Example: \"4.17.15\""
        },
        "maxItems": {
          "type": "number",
          "description": "Example: 10"
        },
        "mcp_compact_mode": {
          "type": "boolean",
          "description": "Example: true"
        },
        "chunkSize": {
          "type": "number",
          "description": "Example: 10"
        }
      },
      "additionalProperties": true
    },
    "example": {
      "ecosystem": "npm",
      "packageName": "lodash",
      "version": "4.17.15",
      "maxItems": 10,
      "mcp_compact_mode": true,
      "chunkSize": 10
    }
  },
  {
    "name": "sec-edgar-filings-mcp-bridge",
    "slug": "sec-edgar-filings-mcp-bridge",
    "description": "Retrieve recent SEC EDGAR filing metadata by company CIK and form type, including 10-K, 10-Q, 8-K and Form 4. Default output returns accession number, form, date and document URL.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "cik": {
          "type": "string",
          "description": "Example: \"0000320193\""
        },
        "formTypes": {
          "type": "array",
          "description": "Example: [\"10-K\", \"10-Q\", \"8-K\"]"
        },
        "maxItems": {
          "type": "number",
          "description": "Example: 5"
        },
        "mcp_compact_mode": {
          "type": "boolean",
          "description": "Example: true"
        },
        "chunkSize": {
          "type": "number",
          "description": "Example: 10"
        }
      },
      "additionalProperties": true
    },
    "example": {
      "cik": "0000320193",
      "formTypes": [
        "10-K",
        "10-Q",
        "8-K"
      ],
      "maxItems": 5,
      "mcp_compact_mode": true,
      "chunkSize": 10
    }
  }
];
const OWNER = 'davanzo_keoma';
function send(obj){ process.stdout.write(JSON.stringify(obj)+'\n'); }
async function callActor(tool,args){
  const token=process.env.APIFY_TOKEN;
  if(!token) throw new Error('APIFY_TOKEN environment variable is required. Create a token in your Apify account settings.');
  const actorId=encodeURIComponent(OWNER+'~'+tool.slug);
  const res=await fetch(`https://api.apify.com/v2/acts/${actorId}/run-sync-get-dataset-items`,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify(args&&Object.keys(args).length?args:tool.example)});
  const text=await res.text();
  if(!res.ok) throw new Error(`Apify API ${res.status}: ${text.slice(0,500)}`);
  return text;
}
const rl=readline.createInterface({input:process.stdin});
rl.on('line',async(line)=>{
  if(!line.trim()) return;
  let msg; try{msg=JSON.parse(line);}catch{return;}
  const {id,method,params}=msg;
  try{
    if(method==='initialize') send({jsonrpc:'2.0',id,result:{protocolVersion:(params&&params.protocolVersion)||'2025-03-26',capabilities:{tools:{}},serverInfo:{name:'universal-actor-factory',version:'0.1.0'}}});
    else if(method==='ping') send({jsonrpc:'2.0',id,result:{}});
    else if(method==='tools/list') send({jsonrpc:'2.0',id,result:{tools:TOOLS.map(t=>({name:t.name,description:t.description,inputSchema:t.inputSchema}))}});
    else if(method==='tools/call'){
      const tool=TOOLS.find(t=>t.name===(params&&params.name));
      if(!tool) throw new Error('Unknown tool: '+(params&&params.name));
      const text=await callActor(tool,(params&&params.arguments)||{});
      send({jsonrpc:'2.0',id,result:{content:[{type:'text',text}],isError:false}});
    }
    else if(id!==undefined) send({jsonrpc:'2.0',id,error:{code:-32601,message:'Method not found: '+method}});
  }catch(e){
    if(id!==undefined) send({jsonrpc:'2.0',id,result:{content:[{type:'text',text:String(e&&e.message||e)}],isError:true}});
  }
});
