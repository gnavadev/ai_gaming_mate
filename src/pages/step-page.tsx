import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { ArrowLeft, ArrowRight, CheckSquare, Square } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PromptBox } from "@/components/prompt-box"
import { ResourceCard } from "@/components/resource-card"
import { RESOURCE_BY_ID } from "@/data/resources"
import { GAME_STEPS, STEP_BY_SLUG } from "@/data/steps"
import type { Resource } from "@/data/schema"
import { cn } from "@/lib/utils"

interface StepPageProps {
  onOpenInstall: (resource: Resource) => void
}

export function StepPage({ onOpenInstall }: StepPageProps) {
  const { slug } = useParams<{ slug: string }>()
  const step = slug ? STEP_BY_SLUG[slug] : undefined

  const storageKey = `gaimingmate-step-${slug ?? ""}`
  const [checked, setChecked] = useState<Record<number, boolean>>({})

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey)
      setChecked(saved ? (JSON.parse(saved) as Record<number, boolean>) : {})
    } catch {
      setChecked({})
    }
  }, [storageKey])

  if (!step) {
    return (
      <div className="space-y-4 py-12 text-center">
        <h1 className="text-2xl font-bold">Step not found</h1>
        <Button size="lg" asChild>
          <Link to="/">Back Home</Link>
        </Button>
      </div>
    )
  }

  const idx = GAME_STEPS.findIndex((s) => s.slug === step.slug)
  const prevStep = idx > 0 ? GAME_STEPS[idx - 1] : undefined
  const nextStep = idx < GAME_STEPS.length - 1 ? GAME_STEPS[idx + 1] : undefined

  const resources = step.recommendedResourceIds
    .map((id) => RESOURCE_BY_ID[id])
    .filter((r): r is Resource => Boolean(r))

  const toggleItem = (i: number) => {
    const next = { ...checked, [i]: !checked[i] }
    setChecked(next)
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      // ignore storage errors
    }
  }

  return (
    <div className="space-y-9 pb-12">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-6">
        <div className="space-y-2">
          <Badge variant="secondary" className="font-mono text-xs">
            Step {step.order} of {GAME_STEPS.length}
          </Badge>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {step.title}
          </h1>
          <p className="text-base text-muted-foreground sm:text-lg">
            {step.tagline}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {prevStep && (
            <Button variant="outline" size="default" asChild>
              <Link to={`/step/${prevStep.slug}`}>
                <ArrowLeft className="size-4" />
                {prevStep.shortTitle}
              </Link>
            </Button>
          )}
          {nextStep && (
            <Button size="default" asChild>
              <Link to={`/step/${nextStep.slug}`}>
                {nextStep.shortTitle}
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>

      {/* Master Prompt */}
      <section className="space-y-3">
        <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
          Paste Into Your Agent
        </h2>
        <PromptBox item={step.masterPrompt} featured />
      </section>

      {/* Extra Prompts */}
      <section className="space-y-3">
        <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
          More Prompts for {step.title}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {step.extraPrompts.map((p) => (
            <PromptBox key={p.label} item={p} />
          ))}
        </div>
      </section>

      {/* Quick Checklist */}
      <section className="space-y-3">
        <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
          Quick Checklist
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {step.quickChecklist.map((item, i) => {
            const done = Boolean(checked[i])
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleItem(i)}
                className={cn(
                  "flex items-center gap-3 rounded-xl border bg-card px-4 py-3.5 text-left text-base transition-colors hover:border-foreground/35",
                  done && "opacity-60"
                )}
              >
                {done ? (
                  <CheckSquare className="size-5 shrink-0 text-foreground" />
                ) : (
                  <Square className="size-5 shrink-0 text-muted-foreground" />
                )}
                <span className={cn(done && "line-through")}>{item}</span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Tools & MCPs */}
      <section className="space-y-4">
        <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
          Tools &amp; MCPs for {step.title}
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
    </div>
  )
}
