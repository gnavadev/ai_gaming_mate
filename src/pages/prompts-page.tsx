import { useMemo, useState } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PromptBox } from "@/components/prompt-box"
import { PROBLEMS } from "@/data/problems"
import { GAME_STEPS } from "@/data/steps"
import type { PromptItem } from "@/data/schema"

interface VaultEntry {
  group: string
  groupLabel: string
  item: PromptItem
  featured?: boolean
}

export function PromptsPage() {
  const [group, setGroup] = useState("all")
  const [query, setQuery] = useState("")

  const allPrompts = useMemo<VaultEntry[]>(() => {
    const out: VaultEntry[] = []
    for (const step of GAME_STEPS) {
      out.push({
        group: step.slug,
        groupLabel: `${step.order}. ${step.shortTitle}`,
        item: step.masterPrompt,
        featured: true,
      })
      for (const extra of step.extraPrompts) {
        out.push({
          group: step.slug,
          groupLabel: `${step.order}. ${step.shortTitle}`,
          item: extra,
        })
      }
    }
    for (const p of PROBLEMS) {
      out.push({
        group: "fixes",
        groupLabel: p.shortTitle,
        item: p.masterPrompt,
        featured: true,
      })
      for (const extra of p.extraPrompts) {
        out.push({
          group: "fixes",
          groupLabel: p.shortTitle,
          item: extra,
        })
      }
    }
    return out
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return allPrompts.filter((entry) => {
      if (group !== "all" && entry.group !== group) return false
      if (q) {
        const hay =
          `${entry.groupLabel} ${entry.item.label} ${entry.item.tag} ${entry.item.prompt}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [allPrompts, group, query])

  return (
    <div className="space-y-7 pb-12">
      <div className="space-y-1.5 border-b pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Prompt Vault
        </h1>
        <p className="text-base text-muted-foreground">
          Copy any prompt, replace{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
            [BRACKETS]
          </code>
          , and paste straight into Cursor, Claude Code, Codex, or OpenCode.
        </p>
      </div>

      <div className="space-y-4">
        <div className="relative max-w-lg">
          <Search className="pointer-events-none absolute top-3 left-3 size-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search prompts (audio, lighting, multiplayer, juice)..."
            className="h-10 pl-9 text-sm"
          />
        </div>

        <Tabs value={group} onValueChange={setGroup}>
          <TabsList className="h-auto w-full flex-wrap justify-start gap-1.5 p-1">
            <TabsTrigger value="all" className="h-9 px-3.5 text-sm">
              All ({allPrompts.length})
            </TabsTrigger>
            <TabsTrigger value="fixes" className="h-9 px-3.5 text-sm">
              Quick Fixes
            </TabsTrigger>
            {GAME_STEPS.map((s) => (
              <TabsTrigger key={s.slug} value={s.slug} className="h-9 px-3.5 text-sm">
                {s.order}. {s.shortTitle}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="grid gap-5">
        {filtered.map((entry) => (
          <PromptBox
            key={`${entry.group}-${entry.item.label}`}
            item={{
              ...entry.item,
              tag: `${entry.groupLabel} · ${entry.item.tag}`,
            }}
            featured={entry.featured}
          />
        ))}
      </div>
    </div>
  )
}
