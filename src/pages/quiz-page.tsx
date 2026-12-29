import { useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  RotateCcw,
  Share2,
} from "lucide-react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PromptBox } from "@/components/prompt-box"
import { ResourceCard } from "@/components/resource-card"
import {
  buildRecommendation,
  DEFAULT_QUIZ_ANSWERS,
  type QuizAnswers,
  type QuizDimension,
  type QuizEnginePref,
  type QuizGenre,
  type QuizPlatform,
  type QuizScope,
} from "@/data/quiz-engine"
import type { AiClient, Resource } from "@/data/schema"
import { AI_CLIENT_META, generateMcpJsonForResources } from "@/lib/config-generator"
import { downloadStarterPackZip, triggerTextDownload } from "@/lib/pack-exporter"
import { cn } from "@/lib/utils"

interface OptionItem<T extends string> {
  value: T
  label: string
  hint: string
}

const DIMENSION_OPTIONS: OptionItem<QuizDimension>[] = [
  { value: "2d-pixel", label: "2D Pixel Art", hint: "Vampire Survivors, Balatro, Stardew" },
  { value: "2d-art", label: "2D Illustrated", hint: "Hollow Knight, Hades, Slay the Spire" },
  { value: "2.5d", label: "2.5D / Isometric", hint: "HD-2D, isometric roguelikes" },
  { value: "3d-stylized", label: "3D Stylized / Low-Poly", hint: "Lethal Company, Risk of Rain 2" },
  { value: "3d-realistic", label: "3D Realistic", hint: "UE5 Lumen, FPS, horror" },
]

const GENRE_OPTIONS: OptionItem<QuizGenre>[] = [
  { value: "roguelike", label: "Roguelike / Arcade", hint: "Fast runs & upgrades" },
  { value: "rpg", label: "RPG / Action RPG", hint: "Loot, quests, stats" },
  { value: "fps", label: "FPS / Shooter", hint: "Gunplay & movement" },
  { value: "platformer", label: "Platformer", hint: "Tight jumps & levels" },
  { value: "cozy-sim", label: "Cozy / Sim / Strategy", hint: "Building & economy" },
  { value: "horror", label: "Horror / Survival", hint: "Lighting & tension" },
  { value: "multiplayer-mmo", label: "MMO / Co-op / Chat Arena", hint: "Play live with chat" },
]

const PLATFORM_OPTIONS: OptionItem<QuizPlatform>[] = [
  { value: "web", label: "Web Browser", hint: "Drop a link in chat, zero install" },
  { value: "pc", label: "PC (Steam / itch.io)", hint: "Full performance & controllers" },
  { value: "roblox", label: "Roblox", hint: "Free 50-player servers + built-in MCP" },
  { value: "mobile", label: "Mobile", hint: "iOS & Android" },
]

const CLIENT_OPTIONS: OptionItem<AiClient>[] = [
  { value: "cursor", label: "Cursor", hint: "Visual AI IDE (.cursor/mcp.json)" },
  { value: "claude-code", label: "Claude Code", hint: "Anthropic terminal harness" },
  { value: "codex", label: "OpenAI Codex", hint: "OpenAI coding harness (config.toml)" },
  { value: "opencode", label: "OpenCode", hint: "Open-source harness (opencode.json)" },
  { value: "windsurf", label: "Windsurf", hint: "Visual AI IDE (Cascade)" },
  { value: "antigravity", label: "Antigravity / Gemini", hint: "Agent skills + MCP" },
  { value: "vscode", label: "VS Code + Copilot", hint: ".vscode/mcp.json" },
]

const SCOPE_OPTIONS: OptionItem<QuizScope>[] = [
  { value: "weekend", label: "Weekend / Stream Build", hint: "Fun playable game fast" },
  { value: "indie", label: "Commercial Indie Release", hint: "Built to ship on Steam/App Store" },
  { value: "nocode", label: "Zero Coding (Drag & Drop)", hint: "Visual game maker, easiest for non-coders" },
]

const ENGINE_PREF_OPTIONS: OptionItem<QuizEnginePref>[] = [
  { value: "auto", label: "Pick the best one for me", hint: "Recommended" },
  { value: "godot", label: "Godot 4", hint: "Free MIT, clean GDScript" },
  { value: "unity", label: "Unity 6", hint: "C#, mobile & indie netcode" },
  { value: "unreal", label: "Unreal Engine 5", hint: "AAA 3D visuals" },
  { value: "roblox", label: "Roblox Studio", hint: "Instant free multiplayer" },
  { value: "bevy", label: "Bevy (Rust)", hint: "100% code-driven 2D/3D (great for AI)" },
  { value: "love2d", label: "LÖVE / Love2D", hint: "Fast Lua 2D (made Balatro)" },
  { value: "gdevelop", label: "GDevelop", hint: "Visual no-code 2D/3D maker" },
  { value: "web", label: "Web (Phaser / Three.js)", hint: "TypeScript browser games" },
]

const TOTAL_STEPS = 5

function parseInitialState(params: URLSearchParams): {
  answers: QuizAnswers
  showResults: boolean
} {
  const done = params.get("done") === "1"
  const answers: QuizAnswers = {
    dimension:
      (params.get("dim") as QuizDimension) || DEFAULT_QUIZ_ANSWERS.dimension,
    genre: (params.get("genre") as QuizGenre) || DEFAULT_QUIZ_ANSWERS.genre,
    platform:
      (params.get("platform") as QuizPlatform) || DEFAULT_QUIZ_ANSWERS.platform,
    aiClient:
      (params.get("client") as AiClient) || DEFAULT_QUIZ_ANSWERS.aiClient,
    scope: (params.get("scope") as QuizScope) || DEFAULT_QUIZ_ANSWERS.scope,
    enginePref:
      (params.get("engine") as QuizEnginePref) || DEFAULT_QUIZ_ANSWERS.enginePref,
  }
  return { answers, showResults: done }
}

interface QuizPageProps {
  onOpenInstall: (resource: Resource) => void
}

export function QuizPage({ onOpenInstall }: QuizPageProps) {
  const [searchParams, setSearchParams] = useSearchParams()
  const initial = useMemo(() => parseInitialState(searchParams), []) // eslint-disable-line react-hooks/exhaustive-deps

  const [answers, setAnswers] = useState<QuizAnswers>(initial.answers)
  const [step, setStep] = useState(0)
  const [showResults, setShowResults] = useState(initial.showResults)
  const [copiedMcp, setCopiedMcp] = useState(false)

  const recommendation = useMemo(() => buildRecommendation(answers), [answers])
  const combinedMcpConfig = useMemo(
    () => generateMcpJsonForResources(recommendation.mcpServers, answers.aiClient),
    [recommendation.mcpServers, answers.aiClient]
  )

  const finishQuiz = (nextAnswers = answers) => {
    setShowResults(true)
    setSearchParams({
      done: "1",
      dim: nextAnswers.dimension,
      genre: nextAnswers.genre,
      platform: nextAnswers.platform,
      client: nextAnswers.aiClient,
      scope: nextAnswers.scope,
      engine: nextAnswers.enginePref,
    })
  }

  const resetQuiz = () => {
    setShowResults(false)
    setStep(0)
    setSearchParams({})
  }

  const handleCopyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast.success("Copied loadout URL")
    } catch {
      toast.error("Could not copy URL")
    }
  }

  const handleDownloadPack = async () => {
    try {
      await downloadStarterPackZip(answers, recommendation)
      toast.success("Downloaded Starter Pack (.zip)")
    } catch {
      toast.error("Could not generate zip")
    }
  }

  const handleCopyMcp = async () => {
    try {
      await navigator.clipboard.writeText(combinedMcpConfig)
      setCopiedMcp(true)
      toast.success(`Copied ${AI_CLIENT_META[answers.aiClient].configPath}`)
      setTimeout(() => setCopiedMcp(false), 1800)
    } catch {
      toast.error("Could not copy config")
    }
  }

  if (showResults) {
    const clientMeta = AI_CLIENT_META[answers.aiClient]
    const configExt = clientMeta.format === "toml" ? "toml" : "json"

    return (
      <div className="space-y-9 pb-14">
        {/* Result Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-6">
          <div className="space-y-1.5">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Your Loadout: {recommendation.primaryEngine.name}
            </h1>
            <p className="text-base text-muted-foreground">
              {recommendation.engineReason}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button size="lg" className="h-11 px-5 text-sm font-bold" onClick={handleDownloadPack}>
              <Download className="size-4" />
              Starter Pack (.zip)
            </Button>
            <Button size="lg" variant="outline" className="h-11" onClick={handleCopyShareUrl}>
              <Share2 className="size-4" />
              Share
            </Button>
            <Button size="lg" variant="ghost" className="h-11" onClick={resetQuiz}>
              <RotateCcw className="size-4" />
              Retake
            </Button>
          </div>
        </div>

        {/* Reality Check Warning */}
        {recommendation.realityCheck && (
          <div className="flex items-start gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-5 text-base">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-500" />
            <div>
              <span className="font-bold">
                {recommendation.realityCheck.title}:{" "}
              </span>
              <span className="text-muted-foreground">
                {recommendation.realityCheck.message}
              </span>
            </div>
          </div>
        )}

        {/* MASTER DO-EVERYTHING PROMPT */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
              1. Copy &amp; Paste Into {clientMeta.label}
            </h2>
            <Button size="sm" variant="outline" className="h-9 text-sm" asChild>
              <a
                href={recommendation.primaryEngine.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Download {recommendation.primaryEngine.name}
                <ExternalLink className="size-3.5" />
              </a>
            </Button>
          </div>
          <PromptBox item={recommendation.masterPrompt} featured />
        </section>

        {/* Follow-up Prompts */}
        <section className="space-y-3">
          <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
            2. Next Prompts (After It Runs)
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {recommendation.followUpPrompts.map((p) => (
              <PromptBox key={p.label} item={p} />
            ))}
          </div>
        </section>

        {/* Recommended Tools & MCPs */}
        <section className="space-y-4">
          <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
            3. Your Tools, MCPs &amp; Rules
          </h2>

          <Tabs defaultValue="mcps" className="space-y-4">
            <TabsList className="h-auto w-full flex-wrap justify-start gap-1.5 p-1">
              <TabsTrigger value="mcps" className="h-9 px-4 text-sm">
                MCP Servers ({recommendation.mcpServers.length})
              </TabsTrigger>
              <TabsTrigger value="skills" className="h-9 px-4 text-sm">
                Rules &amp; Skills ({recommendation.starterTemplates.length})
              </TabsTrigger>
              <TabsTrigger value="art" className="h-9 px-4 text-sm">
                Art &amp; Levels ({recommendation.artAndLevelTools.length})
              </TabsTrigger>
              <TabsTrigger value="audio" className="h-9 px-4 text-sm">
                Audio &amp; Music ({recommendation.audioTools.length})
              </TabsTrigger>
              {recommendation.multiplayerTools.length > 0 && (
                <TabsTrigger value="multiplayer" className="h-9 px-4 text-sm">
                  Multiplayer ({recommendation.multiplayerTools.length})
                </TabsTrigger>
              )}
            </TabsList>

            <TabsContent value="mcps" className="space-y-5">
              <div className="overflow-hidden rounded-2xl border bg-card">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-muted/40 px-5 py-3">
                  <span className="text-sm font-medium">
                    MCP Config →{" "}
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                      {clientMeta.configPath}
                    </code>
                  </span>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-9 px-3.5 text-sm font-semibold"
                      onClick={handleCopyMcp}
                    >
                      {copiedMcp ? (
                        <Check className="size-4" />
                      ) : (
                        <Copy className="size-4" />
                      )}
                      Copy {clientMeta.format.toUpperCase()}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-9 px-3 text-sm"
                      onClick={() => {
                        triggerTextDownload(
                          `mcp-config.${configExt}`,
                          combinedMcpConfig
                        )
                        toast.success(`Saved mcp-config.${configExt}`)
                      }}
                    >
                      <Download className="size-4" />
                      Save
                    </Button>
                  </div>
                </div>
                <pre className="overflow-x-auto bg-zinc-950 p-5 font-mono text-sm text-zinc-100">
                  <code>{combinedMcpConfig}</code>
                </pre>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {recommendation.mcpServers.map((res) => (
                  <ResourceCard
                    key={res.id}
                    resource={res}
                    onOpenInstall={onOpenInstall}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="skills" className="space-y-5">
              <div className="grid gap-4 lg:grid-cols-2">
                {recommendation.starterTemplates.map((tpl) => (
                  <div
                    key={tpl.id}
                    className="overflow-hidden rounded-2xl border bg-card"
                  >
                    <div className="flex items-center justify-between gap-2 border-b bg-muted/40 px-5 py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-base font-bold">{tpl.name}</span>
                        <Badge variant="outline" className="font-mono text-xs">
                          {tpl.filename}
                        </Badge>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-9 px-3.5 text-sm font-semibold"
                        onClick={() => {
                          triggerTextDownload(tpl.filename, tpl.content)
                          toast.success(`Downloaded ${tpl.filename}`)
                        }}
                      >
                        <Download className="size-4" />
                        Save
                      </Button>
                    </div>
                    <pre className="max-h-56 overflow-auto bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-200">
                      <code>{tpl.content}</code>
                    </pre>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {recommendation.skills.map((res) => (
                  <ResourceCard
                    key={res.id}
                    resource={res}
                    onOpenInstall={onOpenInstall}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="art">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {recommendation.artAndLevelTools.map((res) => (
                  <ResourceCard
                    key={res.id}
                    resource={res}
                    onOpenInstall={onOpenInstall}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="audio" className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {recommendation.audioTools.map((res) => (
                  <ResourceCard
                    key={res.id}
                    resource={res}
                    onOpenInstall={onOpenInstall}
                  />
                ))}
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {recommendation.learningResources.map((res) => (
                  <ResourceCard
                    key={res.id}
                    resource={res}
                    onOpenInstall={onOpenInstall}
                  />
                ))}
              </div>
            </TabsContent>

            {recommendation.multiplayerTools.length > 0 && (
              <TabsContent value="multiplayer">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {recommendation.multiplayerTools.map((res) => (
                    <ResourceCard
                      key={res.id}
                      resource={res}
                      onOpenInstall={onOpenInstall}
                    />
                  ))}
                </div>
              </TabsContent>
            )}
          </Tabs>
        </section>
      </div>
    )
  }

  const pct = Math.round(((step + 1) / TOTAL_STEPS) * 100)

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-12">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-sm font-medium text-muted-foreground">
          <span>
            Question {step + 1} of {TOTAL_STEPS}
          </span>
          <span className="font-mono">{pct}%</span>
        </div>
        <Progress value={pct} className="h-2.5" />
      </div>

      <div className="space-y-6 rounded-2xl border bg-card p-6 sm:p-8">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          {step === 0 && "What graphics style?"}
          {step === 1 && "What kind of game?"}
          {step === 2 && "Where will people play?"}
          {step === 3 && "Which AI tool / harness are you using?"}
          {step === 4 && "How do you want to build it?"}
        </h1>

        {step === 0 && (
          <OptionGrid
            options={DIMENSION_OPTIONS}
            value={answers.dimension}
            onChange={(v) => setAnswers({ ...answers, dimension: v })}
          />
        )}
        {step === 1 && (
          <OptionGrid
            options={GENRE_OPTIONS}
            value={answers.genre}
            onChange={(v) => setAnswers({ ...answers, genre: v })}
          />
        )}
        {step === 2 && (
          <OptionGrid
            options={PLATFORM_OPTIONS}
            value={answers.platform}
            onChange={(v) => setAnswers({ ...answers, platform: v })}
          />
        )}
        {step === 3 && (
          <OptionGrid
            options={CLIENT_OPTIONS}
            value={answers.aiClient}
            onChange={(v) => setAnswers({ ...answers, aiClient: v })}
          />
        )}
        {step === 4 && (
          <div className="space-y-6">
            <OptionGrid
              options={SCOPE_OPTIONS}
              value={answers.scope}
              onChange={(v) => setAnswers({ ...answers, scope: v })}
            />
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Engine (optional)
              </p>
              <OptionGrid
                options={ENGINE_PREF_OPTIONS}
                value={answers.enginePref}
                onChange={(v) => setAnswers({ ...answers, enginePref: v })}
              />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between border-t pt-5">
          <Button
            variant="ghost"
            size="lg"
            className="h-12 px-5 text-base"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ArrowLeft className="size-4" />
            Back
          </Button>

          {step < TOTAL_STEPS - 1 ? (
            <Button
              size="lg"
              className="h-12 px-7 text-base font-bold"
              onClick={() => setStep((s) => s + 1)}
            >
              Next
              <ArrowRight className="size-4" />
            </Button>
          ) : (
            <Button
              size="lg"
              className="h-12 px-7 text-base font-bold"
              onClick={() => finishQuiz()}
            >
              Get My Loadout + Prompt
              <ArrowRight className="size-5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

function OptionGrid<T extends string>({
  options,
  value,
  onChange,
}: {
  options: OptionItem<T>[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((opt) => {
        const selected = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              "flex flex-col items-start gap-1 rounded-xl border px-4 py-4 text-left transition-colors",
              selected
                ? "border-foreground bg-accent"
                : "bg-background hover:border-foreground/35 hover:bg-accent/40"
            )}
          >
            <div className="flex w-full items-center justify-between gap-2">
              <span className="text-base font-bold">{opt.label}</span>
              {selected && <Check className="size-5 shrink-0" />}
            </div>
            <span className="text-sm text-muted-foreground">{opt.hint}</span>
          </button>
        )
      })}
    </div>
  )
}
