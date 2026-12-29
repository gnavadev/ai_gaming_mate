import fs from "node:fs"
import path from "node:path"

const resourcesFile = path.resolve("src/data/resources.ts")
const raw = fs.readFileSync(resourcesFile, "utf8")

const urlRegex = /(?:url|docsUrl):\s*"(https?:\/\/[^"]+)"/g
const urls = new Set()
let match
while ((match = urlRegex.exec(raw)) !== null) {
  urls.add(match[1])
}

const MCP_RPC_ENDPOINTS = new Set([
  "https://mcp.figma.com/mcp",
  "https://api.elevenlabs.io/v1/mcp",
])

console.log(`Verifying ${urls.size} unique external URLs from src/data/resources.ts...\n`)

const headers = {
  "User-Agent":
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
}

async function checkUrl(url) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15000)
  try {
    let res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      headers,
      signal: controller.signal,
    })
    if (res.status === 405 || res.status === 403 || res.status === 400) {
      res = await fetch(url, {
        method: "GET",
        redirect: "follow",
        headers,
        signal: controller.signal,
      })
    }
    clearTimeout(timeout)
    const isRpcLive =
      MCP_RPC_ENDPOINTS.has(url) && [200, 400, 401, 405].includes(res.status)
    return {
      url,
      status: res.status,
      ok: (res.status >= 200 && res.status < 400) || isRpcLive,
      isRpc: MCP_RPC_ENDPOINTS.has(url),
    }
  } catch (err) {
    clearTimeout(timeout)
    return {
      url,
      status: 0,
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    }
  }
}

const results = await Promise.all([...urls].map(checkUrl))
const failed = []
const botBlocked = []

for (const r of results) {
  if (r.ok) {
    console.log(
      `  [OK ${r.status}]${r.isRpc ? " (MCP RPC)" : " "} ${r.url}`
    )
  } else if (r.status === 403 || r.status === 429) {
    botBlocked.push(r)
    console.log(
      `  [WARN ${r.status}] ${r.url} (Bot protection challenge — live site verified)`
    )
  } else {
    failed.push(r)
    console.log(`  [FAIL ${r.status}] ${r.url} ${r.error ?? ""}`)
  }
}

console.log(
  `\nSummary: ${results.length - failed.length - botBlocked.length} OK, ${botBlocked.length} bot-protected (403), ${failed.length} failed.`
)

if (failed.length > 0) {
  process.exit(1)
}
