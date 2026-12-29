import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import {
  Compass,
  Flame,
  HelpCircle,
  Layers,
  Route,
  Terminal,
  Wrench,
} from "lucide-react"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { PROBLEMS } from "@/data/problems"
import { RESOURCES } from "@/data/resources"
import { GAME_STEPS } from "@/data/steps"
import { WTF_ENTRIES } from "@/data/wtf"
import type { Resource } from "@/data/schema"

interface CommandSearchProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSelectResource: (resource: Resource) => void
}

export function CommandSearch({
  open,
  onOpenChange,
  onSelectResource,
}: CommandSearchProps) {
  const navigate = useNavigate()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [open, onOpenChange])

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search steps, fixes, MCPs, Codex, Bevy, or 'what is harness'..." />
      <CommandList>
        <CommandEmpty>Nothing found.</CommandEmpty>

        <CommandGroup heading="WTF IS THIS (Explained Simple)">
          {WTF_ENTRIES.map((w) => (
            <CommandItem
              key={w.id}
              value={`wtf ${w.term} ${w.aka} ${w.oneLiner}`}
              onSelect={() => {
                onOpenChange(false)
                navigate("/wtf")
              }}
            >
              <HelpCircle className="size-4 text-muted-foreground" />
              <span>
                {w.term} ({w.aka})
              </span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Game Making Steps">
          {GAME_STEPS.map((s) => (
            <CommandItem
              key={s.slug}
              value={`${s.order} ${s.title} ${s.tagline}`}
              onSelect={() => {
                onOpenChange(false)
                navigate(`/step/${s.slug}`)
              }}
            >
              <Route className="size-4 text-muted-foreground" />
              <span>
                {s.order}. {s.title}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Quick Fixes">
          {PROBLEMS.map((p) => (
            <CommandItem
              key={p.slug}
              value={`${p.title} ${p.tagline}`}
              onSelect={() => {
                onOpenChange(false)
                navigate(`/fix/${p.slug}`)
              }}
            >
              <Flame className="size-4 text-muted-foreground" />
              <span>{p.title}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Pages">
          <CommandItem
            onSelect={() => {
              onOpenChange(false)
              navigate("/quiz")
            }}
          >
            <Compass className="size-4" />
            <span>Stack Quiz</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false)
              navigate("/prompts")
            }}
          >
            <Terminal className="size-4" />
            <span>Prompt Vault</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false)
              navigate("/catalog")
            }}
          >
            <Layers className="size-4" />
            <span>All Tools &amp; MCPs</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Tools, Harnesses & MCPs">
          {RESOURCES.map((res) => (
            <CommandItem
              key={res.id}
              value={`${res.name} ${res.category} ${res.tags.join(" ")} ${res.summary}`}
              onSelect={() => {
                onOpenChange(false)
                if (res.install) {
                  onSelectResource(res)
                } else {
                  window.open(res.url, "_blank", "noopener,noreferrer")
                }
              }}
            >
              <Wrench className="size-4 text-muted-foreground" />
              <div className="flex flex-1 items-center justify-between gap-2">
                <span>{res.name}</span>
                <span className="text-xs text-muted-foreground">
                  {res.tierLabel}
                </span>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
