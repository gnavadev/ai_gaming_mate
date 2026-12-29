import JSZip from "jszip"
import type { QuizAnswers, QuizRecommendation } from "@/data/quiz-engine"
import { AI_CLIENT_META, generateMcpJsonForResources } from "./config-generator"

export function triggerTextDownload(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export async function downloadStarterPackZip(
  answers: QuizAnswers,
  rec: QuizRecommendation
) {
  const zip = new JSZip()
  const clientMeta = AI_CLIENT_META[answers.aiClient]
  const mcpConfig = generateMcpJsonForResources(rec.mcpServers, answers.aiClient)
  const configFileName =
    clientMeta.format === "toml" ? "codex-mcp-config.toml" : "mcp-config.json"

  const readme = `# Starter Loadout (${rec.primaryEngine.name})

1. Open \`MASTER-PROMPT.txt\`, copy it, and paste it into ${clientMeta.label}.
2. Drop \`${configFileName}\` into \`${clientMeta.configPath}\`.
3. Drop \`AGENTS.md\` and \`.agents/skills/game-feel-juice/SKILL.md\` into your repo root.

## Links
- Engine: ${rec.primaryEngine.name}: ${rec.primaryEngine.url}
${rec.mcpServers.map((m) => `- MCP: ${m.name}: ${m.url}`).join("\n")}
${[...rec.artAndLevelTools, ...rec.audioTools, ...rec.multiplayerTools]
  .map((t) => `- Tool: ${t.name}: ${t.url}`)
  .join("\n")}
`

  zip.file("README-SETUP.md", readme)
  zip.file("MASTER-PROMPT.txt", rec.masterPrompt.prompt)
  zip.file(configFileName, mcpConfig)

  for (const tpl of rec.starterTemplates) {
    if (tpl.engine === "any") {
      zip.file(".agents/skills/game-feel-juice/SKILL.md", tpl.content)
    } else {
      zip.file("AGENTS.md", tpl.content)
    }
  }

  const blob = await zip.generateAsync({ type: "blob" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = `gamedev-loadout-${rec.engineTag}-${answers.aiClient}.zip`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
