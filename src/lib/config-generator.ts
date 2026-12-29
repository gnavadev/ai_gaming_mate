import type { AiClient, Resource } from "@/data/schema"

export const AI_CLIENT_META: Record<
  AiClient,
  { label: string; configPath: string; hint: string; format: "json" | "toml" }
> = {
  cursor: {
    label: "Cursor",
    configPath: ".cursor/mcp.json",
    hint: "Paste into .cursor/mcp.json in your game folder.",
    format: "json",
  },
  "claude-code": {
    label: "Claude Code",
    configPath: ".mcp.json",
    hint: "Run the terminal command or drop into .mcp.json.",
    format: "json",
  },
  codex: {
    label: "OpenAI Codex",
    configPath: "~/.codex/config.toml",
    hint: "Run `codex mcp add` or paste into ~/.codex/config.toml.",
    format: "toml",
  },
  opencode: {
    label: "OpenCode",
    configPath: "opencode.json",
    hint: "Drop into opencode.json at your project root.",
    format: "json",
  },
  windsurf: {
    label: "Windsurf",
    configPath: "~/.codeium/windsurf/mcp_config.json",
    hint: "Paste into Windsurf Cascade MCP settings.",
    format: "json",
  },
  antigravity: {
    label: "Antigravity / Gemini",
    configPath: "~/.gemini/settings.json",
    hint: "Paste under mcpServers in your local config.",
    format: "json",
  },
  vscode: {
    label: "VS Code + Copilot",
    configPath: ".vscode/mcp.json",
    hint: "Paste into .vscode/mcp.json inside your game folder.",
    format: "json",
  },
}

function toCodexToml(resources: Resource[]): string {
  const blocks: string[] = []
  for (const res of resources) {
    const name = res.install?.serverName
    const entry = res.install?.mcpJsonEntry
    if (!name || !entry) continue

    const lines = [`[mcp_servers.${name}]`]
    if (typeof entry.url === "string") {
      lines.push(`url = "${entry.url}"`)
    } else {
      if (typeof entry.command === "string") {
        lines.push(`command = "${entry.command}"`)
      }
      if (Array.isArray(entry.args)) {
        const args = entry.args.map((a) => `"${String(a)}"`).join(", ")
        lines.push(`args = [${args}]`)
      }
      if (entry.env && typeof entry.env === "object") {
        lines.push(`[mcp_servers.${name}.env]`)
        for (const [k, v] of Object.entries(entry.env as Record<string, string>)) {
          lines.push(`${k} = "${v}"`)
        }
      }
    }
    blocks.push(lines.join("\n"))
  }

  return blocks.length > 0
    ? blocks.join("\n\n")
    : "# No external MCP servers selected (built-in or CLI setup)."
}

function toOpenCodeJson(resources: Resource[]): string {
  const mcp: Record<string, unknown> = {}
  for (const res of resources) {
    const name = res.install?.serverName
    const entry = res.install?.mcpJsonEntry
    if (!name || !entry) continue

    if (typeof entry.url === "string") {
      mcp[name] = { type: "remote", url: entry.url, enabled: true }
    } else if (typeof entry.command === "string") {
      const args = Array.isArray(entry.args) ? entry.args.map(String) : []
      mcp[name] = {
        type: "local",
        command: [entry.command, ...args],
        ...(entry.env ? { environment: entry.env } : {}),
        enabled: true,
      }
    }
  }
  if (Object.keys(mcp).length === 0) {
    return "// No external MCP servers selected."
  }
  return JSON.stringify({ $schema: "https://opencode.ai/config.json", mcp }, null, 2)
}

export function generateMcpJsonForResources(
  resources: Resource[],
  client: AiClient
): string {
  if (client === "codex") return toCodexToml(resources)
  if (client === "opencode") return toOpenCodeJson(resources)

  const entries: Record<string, unknown> = {}
  for (const res of resources) {
    if (res.install?.serverName && res.install?.mcpJsonEntry) {
      entries[res.install.serverName] = res.install.mcpJsonEntry
    }
  }

  if (Object.keys(entries).length === 0) {
    return "// No JSON MCP servers selected (built-in or CLI-only setup)."
  }

  if (client === "vscode") {
    return JSON.stringify({ servers: entries }, null, 2)
  }

  return JSON.stringify({ mcpServers: entries }, null, 2)
}

export function generateSingleResourceSnippet(
  resource: Resource,
  client: AiClient
): { command?: string; json?: string } {
  const install = resource.install
  if (!install) return {}

  let command: string | undefined
  if (client === "claude-code" && install.claudeCodeCmd) {
    command = install.claudeCodeCmd
  } else if (client === "codex" && install.codexCmd) {
    command = install.codexCmd
  } else if (install.cliCmd) {
    command = install.cliCmd
  }

  const json =
    install.serverName && install.mcpJsonEntry
      ? generateMcpJsonForResources([resource], client)
      : undefined

  return { command, json }
}
