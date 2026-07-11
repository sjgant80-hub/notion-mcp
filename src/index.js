#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';

const TOOLS = [
  {
    "name": "getUser",
    "description": "GET /v1/users/{user_id} · Retrieve a user",
    "inputSchema": {
      "type": "object",
      "properties": {
        "user_id": {
          "type": "string"
        },
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "getUsers",
    "description": "GET /v1/users · List all users",
    "inputSchema": {
      "type": "object",
      "properties": {
        "start_cursor": {
          "type": "string"
        },
        "page_size": {
          "type": "string"
        },
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "getSelf",
    "description": "GET /v1/users/me · Retrieve your token's bot user",
    "inputSchema": {
      "type": "object",
      "properties": {
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "postSearch",
    "description": "POST /v1/search · Search by title",
    "inputSchema": {
      "type": "object",
      "properties": {
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "getBlockChildren",
    "description": "GET /v1/blocks/{block_id}/children · Retrieve block children",
    "inputSchema": {
      "type": "object",
      "properties": {
        "block_id": {
          "type": "string"
        },
        "start_cursor": {
          "type": "string"
        },
        "page_size": {
          "type": "string"
        },
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "patchBlockChildren",
    "description": "PATCH /v1/blocks/{block_id}/children · Append block children",
    "inputSchema": {
      "type": "object",
      "properties": {
        "block_id": {
          "type": "string"
        },
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "retrieveABlock",
    "description": "GET /v1/blocks/{block_id} · Retrieve a block",
    "inputSchema": {
      "type": "object",
      "properties": {
        "block_id": {
          "type": "string"
        },
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "updateABlock",
    "description": "PATCH /v1/blocks/{block_id} · Update a block",
    "inputSchema": {
      "type": "object",
      "properties": {
        "block_id": {
          "type": "string"
        },
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "deleteABlock",
    "description": "DELETE /v1/blocks/{block_id} · Delete a block",
    "inputSchema": {
      "type": "object",
      "properties": {
        "block_id": {
          "type": "string"
        },
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "retrieveAPage",
    "description": "GET /v1/pages/{page_id} · Retrieve a page",
    "inputSchema": {
      "type": "object",
      "properties": {
        "page_id": {
          "type": "string"
        },
        "filter_properties": {
          "type": "string"
        },
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "patchPage",
    "description": "PATCH /v1/pages/{page_id} · Update page properties",
    "inputSchema": {
      "type": "object",
      "properties": {
        "page_id": {
          "type": "string"
        },
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "postPage",
    "description": "POST /v1/pages · Create a page",
    "inputSchema": {
      "type": "object",
      "properties": {
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "retrieveAPageProperty",
    "description": "GET /v1/pages/{page_id}/properties/{property_id} · Retrieve a page property item",
    "inputSchema": {
      "type": "object",
      "properties": {
        "page_id": {
          "type": "string"
        },
        "property_id": {
          "type": "string"
        },
        "page_size": {
          "type": "string"
        },
        "start_cursor": {
          "type": "string"
        },
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "retrieveAComment",
    "description": "GET /v1/comments · Retrieve comments",
    "inputSchema": {
      "type": "object",
      "properties": {
        "block_id": {
          "type": "string"
        },
        "start_cursor": {
          "type": "string"
        },
        "page_size": {
          "type": "string"
        },
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "createAComment",
    "description": "POST /v1/comments · Create comment",
    "inputSchema": {
      "type": "object",
      "properties": {}
    }
  },
  {
    "name": "queryDataSource",
    "description": "POST /v1/data_sources/{data_source_id}/query · Query a data source",
    "inputSchema": {
      "type": "object",
      "properties": {
        "data_source_id": {
          "type": "string"
        },
        "filter_properties": {
          "type": "string"
        },
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "retrieveADataSource",
    "description": "GET /v1/data_sources/{data_source_id} · Retrieve a data source",
    "inputSchema": {
      "type": "object",
      "properties": {
        "data_source_id": {
          "type": "string"
        },
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "updateADataSource",
    "description": "PATCH /v1/data_sources/{data_source_id} · Update a data source",
    "inputSchema": {
      "type": "object",
      "properties": {
        "data_source_id": {
          "type": "string"
        },
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "createADataSource",
    "description": "POST /v1/data_sources · Create a data source",
    "inputSchema": {
      "type": "object",
      "properties": {
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "listDataSourceTemplates",
    "description": "GET /v1/data_sources/{data_source_id}/templates · List templates in a data source",
    "inputSchema": {
      "type": "object",
      "properties": {
        "data_source_id": {
          "type": "string"
        },
        "start_cursor": {
          "type": "string"
        },
        "page_size": {
          "type": "string"
        },
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "retrieveADatabase",
    "description": "GET /v1/databases/{database_id} · Retrieve a database",
    "inputSchema": {
      "type": "object",
      "properties": {
        "database_id": {
          "type": "string"
        },
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "movePage",
    "description": "POST /v1/pages/{page_id}/move · Move a page",
    "inputSchema": {
      "type": "object",
      "properties": {
        "page_id": {
          "type": "string"
        },
        "undefined": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "retrievePageMarkdown",
    "description": "GET /v1/pages/{page_id}/markdown · Retrieve a page as Markdown",
    "inputSchema": {
      "type": "object",
      "properties": {
        "page_id": {
          "type": "string"
        },
        "include_transcript": {
          "type": "string"
        },
        "Notion-Version": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "updatePageMarkdown",
    "description": "PATCH /v1/pages/{page_id}/markdown · Update a page's content as Markdown",
    "inputSchema": {
      "type": "object",
      "properties": {
        "page_id": {
          "type": "string"
        },
        "Notion-Version": {
          "type": "string"
        }
      }
    }
  }
];
const UPSTREAM = process.env.UPSTREAM || 'https://api.notion.com';
const APIKEY = process.env.NOTION_KEY || process.env.API_KEY || '';

const server = new Server({ name: 'notion-mcp', version: '1.0.0' }, { capabilities: { tools: {} } });
server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
server.setRequestHandler(CallToolRequestSchema, async (req) => {
  const tool = TOOLS.find(t => t.name === req.params.name);
  if (!tool) throw new Error('unknown tool');
  const args = req.params.arguments || {};
  const path = tool.description.match(/(GET|POST|PUT|PATCH|DELETE) (\S+)/) || [];
  const method = path[1] || 'GET';
  let url = new URL(path[2] || '/', UPSTREAM);
  for (const [k, v] of Object.entries(args)) if (typeof v === 'string' && url.pathname.includes('{' + k + '}')) url.pathname = url.pathname.replace('{' + k + '}', v);
  const opts = { method, headers: { Authorization: APIKEY ? 'Bearer ' + APIKEY : '' } };
  if (method !== 'GET' && Object.keys(args).length) { opts.body = JSON.stringify(args); opts.headers['Content-Type'] = 'application/json'; }
  const res = await fetch(url, opts);
  const txt = await res.text();
  return { content: [{ type: 'text', text: txt.slice(0, 4000) }] };
});

await server.connect(new StdioServerTransport());
console.error('notion-mcp v1.0.0 · stdio ready · 24 tools');
