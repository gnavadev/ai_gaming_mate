import { useMemo, useState } from "react"
import { Download, Search, X } from "lucide-react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ResourceCard } from "@/components/resource-card"
import { RESOURCES } from "@/data/resources"
import { STARTER_TEMPLATES } from "@/data/starter-templates"
import type {
  Dimension,
  EngineTag,
  Resource,
  ResourceCategory,
} from "@/data/schema"
import { triggerTextDownload } from "@/lib/pack-exporter"

const CATEGORIES: { value: "all" | ResourceCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "harness", label: "AI Harnesses" },
  { value: "mcp", label: "MCP Servers" },
  { value: "skills", label: "Skills & Rules" },
  { value: "engine", label: "Engines" },
  { value: "art", label: "Art & AI 3D/2D" },
  { value: "audio", label: "Audio & Music" },
  { value: "multiplayer", label: "Multiplayer" },
  { value: "learning", label: "Learn & Ship" },
]

const DIMENSIONS: { value: "all" | Dimension; label: string }[] = [
  { value: "all", label: "Any" },
  { value: "2d", label: "2D" },
  { value: "2.5d", label: "2.5D" },
  { value: "3d", label: "3D" },
]

const ENGINES: { value: "all" | EngineTag; label: string }[] = [
  { value: "all", label: "All Engines" },
  { value: "godot", label: "Godot" },
  { value: "unity", label: "Unity" },
  { value: "unreal", label: "Unreal" },
  { value: "roblox", label: "Roblox" },
  { value: "bevy", label: "Bevy" },
  { value: "love2d", label: "Love2D" },
  { value: "gdevelop", label: "GDevelop" },
  { value: "web", label: "Web" },
]

interface CatalogPageProps {
  onOpenInstall: (resource: Resource) => void
}

export function CatalogPage({ onOpenInstall }: CatalogPageProps) {
  const [category, setCategory] = useState<"all" | ResourceCategory>("all")
  const [dimension, setDimension] = useState<"all" | Dimension>("all")
  const [engine, setEngine] = useState<"all" | EngineTag>("all")
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return RESOURCES.filter((r) => {
      if (category !== "all" && r.category !== category) return false
      if (
        dimension !== "all" &&
        !r.dimensions.includes(dimension) &&
        !r.dimensions.includes("any")
      ) {
        return false
      }
      if (
        engine !== "all" &&
        !r.engines.includes(engine) &&
        !r.engines.includes("any")
      ) {
        return false
      }
      if (q) {
        const hay = `${r.name} ${r.summary} ${r.tags.join(" ")}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [category, dimension, engine, query])

  const hasFilters =
    category !== "all" || dimension !== "all" || engine !== "all" || query !== ""

  return (
    <div className="space-y-8 pb-14">
      <div className="space-y-1.5 border-b pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          All Tools ({RESOURCES.length})
        </h1>
        <p className="text-base text-muted-foreground">
          AI harnesses, MCP servers, indie &amp; AAA engines, AI art/music tools, and
          netcode. All real, widely-used, and link-verified.
        </p>
      </div>

      <div className="space-y-4">
        <Tabs
          value={category}
          onValueChange={(v) => setCategory(v as "all" | ResourceCategory)}
        >
          <TabsList className="h-auto w-full flex-wrap justify-start gap-1.5 p-1">
            {CATEGORIES.map((c) => (
              <TabsTrigger key={c.value} value={c.value} className="h-9 px-3.5 text-sm">
                {c.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-56 flex-1">
            <Search className="pointer-events-none absolute top-3 left-3 size-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter tools (Codex, Bevy, Suno, Blender...)..."
              className="h-10 pl-9 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {DIMENSIONS.map((d) => (
              <Button
                key={d.value}
                size="sm"
                variant={dimension === d.value ? "default" : "outline"}
                className="h-9 px-3 text-sm"
                onClick={() => setDimension(d.value)}
              >
                {d.label}
              </Button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {ENGINES.map((e) => (
              <Button
                key={e.value}
                size="sm"
                variant={engine === e.value ? "secondary" : "ghost"}
                className="h-9 px-3 text-sm"
                onClick={() => setEngine(e.value)}
              >
                {e.label}
              </Button>
            ))}
          </div>

          {hasFilters && (
            <Button
              size="sm"
              variant="ghost"
              className="h-9 text-sm"
              onClick={() => {
                setCategory("all")
                setDimension("all")
                setEngine("all")
                setQuery("")
              }}
            >
              <X className="size-4" />
              Reset
            </Button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border py-12 text-center text-base text-muted-foreground">
          No matching tools.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((res) => (
            <ResourceCard
              key={res.id}
              resource={res}
              onOpenInstall={onOpenInstall}
            />
          ))}
        </div>
      )}

      {/* 1-Click Rule Files */}
      <section className="space-y-4 border-t pt-8">
        <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
          Downloadable Engine Rule Files
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STARTER_TEMPLATES.map((tpl) => (
            <div
              key={tpl.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border bg-card p-5"
            >
              <div className="space-y-2">
                <Badge variant="outline" className="font-mono text-xs">
                  {tpl.targetPath}
                </Badge>
                <p className="text-base font-bold">{tpl.name}</p>
                <p className="text-sm text-muted-foreground">{tpl.description}</p>
              </div>
              <Button
                size="default"
                variant="outline"
                className="h-10 text-sm font-semibold"
                onClick={() => {
                  triggerTextDownload(tpl.filename, tpl.content)
                  toast.success(`Downloaded ${tpl.filename}`)
                }}
              >
                <Download className="size-4" />
                Download {tpl.filename}
              </Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
