import { Link } from "react-router-dom"
import {
  ArrowRight,
  Compass,
  Gamepad2,
  HelpCircle,
  Layout,
  Lightbulb,
  Map,
  Palette,
  Rocket,
  Sparkles,
  Terminal,
  Users,
  Volume2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ResourceCard } from "@/components/resource-card"
import { PROBLEMS } from "@/data/problems"
import { RESOURCES } from "@/data/resources"
import { GAME_STEPS } from "@/data/steps"
import type { GameStep, Resource } from "@/data/schema"
import { PROBLEM_ICONS } from "@/lib/problem-icons"
import { SITE_CONFIG } from "@/lib/site-config"

const STEP_ICONS: Record<GameStep["icon"], typeof Lightbulb> = {
  lightbulb: Lightbulb,
  gamepad: Gamepad2,
  map: Map,
  palette: Palette,
  volume: Volume2,
  layout: Layout,
  sparkles: Sparkles,
  users: Users,
  rocket: Rocket,
}

interface HomePageProps {
  onOpenInstall: (resource: Resource) => void
}

export function HomePage({ onOpenInstall }: HomePageProps) {
  const harnesses = RESOURCES.filter((r) => r.category === "harness")
  const coreMcps = RESOURCES.filter((r) => r.category === "mcp").slice(0, 6)

  return (
    <div className="space-y-12 pb-12">
      {/* Big Stream-Readable Hero + Giant Quiz CTA */}
      <section className="space-y-6 border-b pb-8">
        <div className="space-y-2.5">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            {SITE_CONFIG.tagline}
          </h1>
          <p className="text-lg text-muted-foreground sm:text-xl">
            {SITE_CONFIG.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            size="lg"
            asChild
            className="h-14 rounded-xl px-8 text-lg font-bold shadow-sm"
          >
            <Link to="/quiz">
              <Compass className="size-5" />
              Take the 30s Stack Quiz
              <ArrowRight className="size-5" />
            </Link>
          </Button>

          <Button
            size="lg"
            variant="outline"
            asChild
            className="h-14 rounded-xl px-6 text-base font-semibold"
          >
            <Link to="/prompts">
              <Terminal className="size-5" />
              Prompt Vault
            </Link>
          </Button>

          <Button
            size="lg"
            variant="ghost"
            asChild
            className="h-14 rounded-xl px-5 text-base font-semibold"
          >
            <Link to="/wtf">
              <HelpCircle className="size-5" />
              WTF IS THIS?
            </Link>
          </Button>
        </div>
      </section>

      {/* Quick Fixes */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
            Quick Fixes ({PROBLEMS.length} Common Problems)
          </h2>
          <span className="text-xs text-muted-foreground">
            Click your bug → copy prompt → paste in AI
          </span>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map((problem) => {
            const Icon = PROBLEM_ICONS[problem.icon]
            return (
              <Link
                key={problem.slug}
                to={`/fix/${problem.slug}`}
                className="group flex flex-col justify-between gap-3 rounded-2xl border bg-card p-5 transition-colors hover:border-foreground/35"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Icon className="size-5 text-muted-foreground transition-colors group-hover:text-foreground" />
                    <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </div>
                  <p className="text-lg font-bold leading-snug">
                    &ldquo;{problem.title}&rdquo;
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {problem.tagline}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Every Step of Making a Game */}
      <section className="space-y-4">
        <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
          Every Step of Making a Game
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GAME_STEPS.map((step) => {
            const Icon = STEP_ICONS[step.icon]
            return (
              <Link
                key={step.slug}
                to={`/step/${step.slug}`}
                className="group flex items-start gap-3.5 rounded-2xl border bg-card p-5 transition-colors hover:border-foreground/35"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
                  <Icon className="size-5" />
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-bold">
                      {step.order}. {step.title}
                    </span>
                    <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.tagline}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* AI Coding Harnesses */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
            AI Coding Harnesses (Pick One)
          </h2>
          <Button variant="ghost" size="sm" className="text-sm font-medium" asChild>
            <Link to="/wtf">
              What&apos;s a harness?
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {harnesses.map((res) => (
            <ResourceCard
              key={res.id}
              resource={res}
              onOpenInstall={onOpenInstall}
            />
          ))}
        </div>
      </section>

      {/* Core MCP Servers */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
            Essential MCP Servers
          </h2>
          <Button variant="ghost" size="sm" className="text-sm font-medium" asChild>
            <Link to="/catalog">
              All {RESOURCES.length} tools
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coreMcps.map((res) => (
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
