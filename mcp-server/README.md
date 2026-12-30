# Saumya Tours — Open MCP Server (Gemini & ChatGPT)

An open, zero-dependency **Model Context Protocol (MCP)** server that connects **Gemini**, **ChatGPT**, **Antigravity**, and any standard MCP client directly to the Saumya Tours Quote Portal (`https://saumyatours.com/quote-builder`).

## Exposed MCP Tools
- `create_quote` — Generates a Saumya Tours **Quotation** or **Booking Confirmation**, returning:
  1. A **1-tap Quote Portal URL** (`https://saumyatours.com/quote-builder#q=...`) that pre-fills the mobile portal for instant A4 PDF printing.
  2. Clean **WhatsApp quote text** and a direct `wa.me` link.
- `list_fleet` — Returns Saumya Tours' fleet (`Nissan Caravan E25`, `Sunlong 30-Seater Coach`, `Mercedes-Benz AMG C-Class`), partner vehicles, and 6 guide languages.
- `list_tour_packages` — Returns published Sri Lanka and Dambadiva packages.
- `format_whatsapp_quote` — Formats any quote object cleanly for WhatsApp.

## 1. Run Locally
```bash
# Streamable HTTP MCP server (default: http://localhost:8787/mcp)
npm run mcp:http

# Or local stdio MCP server (for Gemini CLI / Antigravity / Claude Desktop)
npm run mcp:stdio
```

## 2. Set Up `contact@saumyatours.com` → `kythonlk@gmail.com` & Deploy Worker (Cloudflare)
One single Cloudflare Worker (`saumya-quotes-mcp`) handles BOTH:
- **`POST /mcp`** — Open MCP endpoint for ChatGPT & Gemini
- **`POST /api/inquiry`** — Website inquiry & hire forms emailed directly to `kythonlk@gmail.com` via Cloudflare Email Service (`send_email` binding)

```bash
# 1. Sign in to Wrangler (grants Email, DNS & Workers scopes automatically)
npx wrangler login

# 2. Enable Email Routing & create contact@saumyatours.com -> kythonlk@gmail.com alias
npx wrangler email routing enable saumyatours.com
npx wrangler email routing addresses create kythonlk@gmail.com
# (Click the verification link Cloudflare sends to kythonlk@gmail.com)
npx wrangler email routing rules create saumyatours.com \
  --match-to contact@saumyatours.com \
  --action-forward kythonlk@gmail.com

# 3. Enable Email Sending on saumyatours.com (adds SPF & DKIM DNS records)
npx wrangler email sending enable saumyatours.com

# 4. Deploy the Worker (serves /mcp + /api/inquiry)
npx wrangler deploy -c mcp-server/wrangler.jsonc
```

After deploying, the live Worker runs at:
- **Open MCP (ChatGPT / Gemini):** `https://saumya-quotes-mcp.kythonlk.workers.dev/mcp`
- **Website form emailer:** `https://saumya-quotes-mcp.kythonlk.workers.dev/api/inquiry` (wired as the default `inquiryEndpoint` in `src/lib/site.ts`, overridable with `PUBLIC_INQUIRY_ENDPOINT`)

*(Optional: to protect `/mcp` with a bearer token, run `npx wrangler secret put MCP_API_KEY -c mcp-server/wrangler.jsonc`. Leave unset to keep it open.)*

## 3. Connect to ChatGPT (Remote MCP Connector)
1. Open **ChatGPT → Settings → Apps & Connectors** (enable Developer Mode if prompted).
2. Click **Create Connector** → **MCP Server**.
3. Set **MCP Server URL** to your deployed `https://<your-worker-domain>/mcp`.
4. Authentication: **No authentication** (open MCP) or **Bearer Token** if you set `MCP_API_KEY`.
5. Ask ChatGPT: *"Create a Saumya Tours quote for 150,000 LKR, Nissan Caravan E25, 5 days Kandy & Ella"* — then tap the returned `https://saumyatours.com/quote-builder#q=...` link on your phone to print/save the PDF!

## 4. Connect to Gemini CLI / Antigravity
Add to `~/.gemini/settings.json` (or your MCP config):

**Remote HTTPS MCP:**
```json
{
  "mcpServers": {
    "saumya-quotes": {
      "httpUrl": "https://saumya-quotes-mcp.<your-subdomain>.workers.dev/mcp"
    }
  }
}
```

**Or Local Stdio MCP (no hosting needed on your machine):**
```json
{
  "mcpServers": {
    "saumya-quotes": {
      "command": "node",
      "args": ["/home/kythonlk/sam/saumya/mcp-server/stdio.mjs"]
    }
  }
}
```
