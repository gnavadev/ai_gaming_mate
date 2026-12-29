import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import {
  ArrowLeft,
  Check,
  CheckSquare,
  Copy,
  Square,
} from "lucide-react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PromptBox } from "@/components/prompt-box"
import { ResourceCard } from "@/components/resource-card"
import { PROBLEM_BY_SLUG, PROBLEMS } from "@/data/problems"
import { RESOURCE_BY_ID } from "@/data/resources"
import type { Resource, ShaderCard } from "@/data/schema"
import { cn } from "@/lib/utils"

interface FixPageProps {
  onOpenInstall: (resource: Resource) => void
}

function fpsBadgeVariant(cost: ShaderCard["fpsCost"]) {
  if (cost === "Low FPS Cost") return "official" as const
  if (cost === "Medium FPS Cost") return "community" as const
  return "destructive" as const
}

export function FixPage({ onOpenInstall }: FixPageProps) {
  const { slug } = useParams<{ slug: string }>()
  const problem = slug ? PROBLEM_BY_SLUG[slug] : undefined

  const storageKey = `gaimingmate-fix-${slug ?? ""}`
  const [checked, setChecked] = useState<Record<number, boolean>>({})
  const [copiedShader, setCopiedShader] = useState<string | null>(null)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey)
      setChecked(saved ? (JSON.parse(saved) as Record<number, boolean>) : {})
    } catch {
      setChecked({})
    }
  }, [storageKey])

  if (!problem) {
    return (
      <div className="space-y-4 py-12 text-center">
        <h1 className="text-2xl font-bold">Fix not found</h1>
        <Button size="lg" asChild>
          <Link to="/">Back Home</Link>
        </Button>
      </div>
    )
  }

  const toggleItem = (idx: number) => {
    const next = { ...checked, [idx]: !checked[idx] }
    setChecked(next)
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      // ignore storage errors
    }
  }

  const copyShaderPrompt = async (card: ShaderCard) => {
    try {
      await navigator.clipboard.writeText(card.prompt)
      setCopiedShader(card.name)
      toast.success(`Copied ${card.name} prompt!`)
      setTimeout(() => setCopiedShader(null), 1800)
    } catch {
      toast.error("Could not copy prompt")
    }
  }

  const resources = problem.recommendedResourceIds
    .map((id) => RESOURCE_BY_ID[id])
    .filter((r): r is Resource => Boolean(r))

  return (
    <div className="space-y-10 pb-14">
      <div className="space-y-2 border-b pb-6">
        <Button variant="ghost" size="sm" asChild className="-ml-2 text-sm">
          <Link to="/">
            <ArrowLeft className="size-4" />
            Home
          </Link>
        </Button>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          &ldquo;{problem.title}&rdquo;
        </h1>
        <p className="text-base text-muted-foreground sm:text-lg">
          {problem.tagline}
        </p>
      </div>

      {/* Master Fix Prompt */}
      <section className="space-y-3">
        <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
          Paste Into Your Agent
        </h2>
        <PromptBox item={problem.masterPrompt} featured />
      </section>

      {/* Shaders, Volumetrics & Lighting Cheat Sheet (when present) */}
      {problem.shaderGuide && problem.shaderGuide.length > 0 && (
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
              Shaders, Lighting &amp; Rendering Styles (Pick Your Look)
            </h2>
            <p className="text-sm text-muted-foreground">
              Every style below includes its real FPS impact and a 1-click prompt you
              can paste into your agent.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {problem.shaderGuide.map((card) => (
              <div
                key={card.name}
                className="flex flex-col justify-between gap-4 rounded-2xl border bg-card p-5"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold">{card.name}</h3>
                    <Badge variant={fpsBadgeVariant(card.fpsCost)}>
                      {card.fpsCost}
                    </Badge>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground/90">
                    {card.looksLike}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    <span className="font-semibold text-foreground">Best for: </span>
                    {card.bestFor}
                  </p>
                </div>

                <Button
                  size="default"
                  variant="outline"
                  className="h-10 w-full text-sm font-semibold"
                  onClick={() => copyShaderPrompt(card)}
                >
                  {copiedShader === card.name ? (
                    <>
                      <Check className="size-4" />
                      Copied Prompt!
                    </>
                  ) : (
                    <>
                      <Copy className="size-4" />
                      Copy Prompt for {card.name}
                    </>
                  )}
                </Button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Extra Prompts */}
      {problem.extraPrompts.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
            More Fix Prompts
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {problem.extraPrompts.map((p) => (
              <PromptBox key={p.label} item={p} />
            ))}
          </div>
        </section>
      )}

      {/* Checklist */}
      <section className="space-y-3">
        <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
          Fast Checklist
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {problem.quickChecklist.map((item, idx) => {
            const isDone = Boolean(checked[idx])
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleItem(idx)}
                className={cn(
                  "flex items-center gap-3 rounded-xl border bg-card px-4 py-3.5 text-left text-base transition-colors hover:border-foreground/35",
                  isDone && "opacity-60"
                )}
              >
                {isDone ? (
                  <CheckSquare className="size-5 shrink-0 text-foreground" />
                ) : (
                  <Square className="size-5 shrink-0 text-muted-foreground" />
                )}
                <span className={cn(isDone && "line-through")}>{item}</span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Verified Tools */}
      <section className="space-y-4">
        <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
          Tools &amp; MCPs That Fix This
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((res) => (
            <ResourceCard
              key={res.id}
              resource={res}
              onOpenInstall={onOpenInstall}
            />
          ))}
        </div>
      </section>

      {/* Other Fixes */}
      <div className="space-y-3 border-t pt-6">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Other Quick Fixes
        </p>
        <div className="flex flex-wrap gap-2">
          {PROBLEMS.filter((p) => p.slug !== problem.slug).map((p) => (
            <Button key={p.slug} variant="outline" size="sm" className="h-9 text-sm" asChild>
              <Link to={`/fix/${p.slug}`}>{p.shortTitle}</Link>
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
