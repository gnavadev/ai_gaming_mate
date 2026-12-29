import { useState, type ReactNode } from "react"
import { Link, useLocation } from "react-router-dom"
import {
  Compass,
  Gamepad2,
  HelpCircle,
  Home,
  Layers,
  Layout,
  Lightbulb,
  Map,
  Menu,
  Moon,
  Palette,
  Rocket,
  Search,
  Sparkles,
  Sun,
  Terminal,
  Users,
  Volume2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { useTheme } from "@/components/theme-provider"
import { CommandSearch } from "@/components/command-search"
import { InstallSheet } from "@/components/install-sheet"
import { PROBLEMS } from "@/data/problems"
import { GAME_STEPS } from "@/data/steps"
import type { GameStep, Resource } from "@/data/schema"
import { PROBLEM_ICONS } from "@/lib/problem-icons"
import { SITE_CONFIG } from "@/lib/site-config"
import { cn } from "@/lib/utils"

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

const FIX_ICONS = PROBLEM_ICONS

const MAIN_NAV = [
  { to: "/", label: "Home", icon: Home },
  { to: "/quiz", label: "Stack Quiz", icon: Compass },
  { to: "/prompts", label: "Prompt Vault", icon: Terminal },
  { to: "/catalog", label: "All Tools", icon: Layers },
  { to: "/wtf", label: "WTF IS THIS", icon: HelpCircle },
]

interface AppShellProps {
  children: ReactNode
  activeInstallResource: Resource | null
  onSelectInstallResource: (resource: Resource | null) => void
}

export function AppShell({
  children,
  activeInstallResource,
  onSelectInstallResource,
}: AppShellProps) {
  const { pathname } = useLocation()
  const { theme, toggleTheme } = useTheme()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [cmdOpen, setCmdOpen] = useState(false)

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-3 border-b px-4">
        <Link
          to="/"
          onClick={() => setMobileNavOpen(false)}
          className="flex items-center gap-2.5 font-bold tracking-tight"
        >
          <div className="flex size-8 items-center justify-center rounded-lg bg-foreground text-background">
            <Gamepad2 className="size-4" />
          </div>
          <span className="text-base font-extrabold">{SITE_CONFIG.name}</span>
        </Link>
      </div>

      <ScrollArea className="flex-1 px-3 py-4">
        <div className="space-y-5">
          <div className="space-y-1">
            {MAIN_NAV.map((item) => {
              const Icon = item.icon
              const active =
                item.to === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.to)
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileNavOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-[15px] transition-colors",
                    active
                      ? "bg-accent font-semibold text-foreground"
                      : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                  )}
                >
                  <Icon className="size-4 shrink-0" />
                  {item.label}
                </Link>
              )
            })}
          </div>

          <Separator />

          <div className="space-y-1">
            <p className="px-3 pb-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Game Steps
            </p>
            {GAME_STEPS.map((step) => {
              const Icon = STEP_ICONS[step.icon]
              const target = `/step/${step.slug}`
              const active = pathname === target
              return (
                <Link
                  key={step.slug}
                  to={target}
                  onClick={() => setMobileNavOpen(false)}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-3 py-2 text-[15px] transition-colors",
                    active
                      ? "bg-accent font-semibold text-foreground"
                      : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                  )}
                >
                  <Icon className="size-4 shrink-0" />
                  <span className="truncate">
                    {step.order}. {step.shortTitle}
                  </span>
                </Link>
              )
            })}
          </div>

          <Separator />

          <div className="space-y-1">
            <p className="px-3 pb-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Quick Fixes
            </p>
            {PROBLEMS.map((problem) => {
              const Icon = FIX_ICONS[problem.icon]
              const target = `/fix/${problem.slug}`
              const active = pathname === target
              return (
                <Link
                  key={problem.slug}
                  to={target}
                  onClick={() => setMobileNavOpen(false)}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-3 py-2 text-[15px] transition-colors",
                    active
                      ? "bg-accent font-semibold text-foreground"
                      : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                  )}
                >
                  <Icon className="size-4 shrink-0" />
                  <span className="truncate">{problem.shortTitle}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </ScrollArea>

      <div className="border-t p-3">
        <a
          href="https://www.buymeacoffee.com/gnavadev"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center rounded-lg transition-opacity hover:opacity-90"
        >
          <img
            src="https://cdn.buymeacoffee.com/buttons/v2/arial-yellow.png"
            alt="Buy Me a Coffee"
            className="h-11 w-auto rounded-lg"
          />
        </a>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="sticky top-0 hidden h-screen w-68 shrink-0 border-r bg-sidebar lg:block">
        {sidebarContent}
      </aside>

      <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>
          {sidebarContent}
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b bg-background/90 px-4 backdrop-blur-sm lg:px-8">
          <div className="flex items-center gap-2.5">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </Button>

            <Button
              variant="outline"
              className="h-10 w-48 justify-between text-muted-foreground sm:w-72"
              onClick={() => setCmdOpen(true)}
            >
              <span className="flex items-center gap-2 truncate text-sm">
                <Search className="size-4 shrink-0" />
                Search anything...
              </span>
              <kbd className="hidden rounded border bg-muted px-2 py-0.5 font-mono text-xs sm:inline-block">
                ⌘K
              </kbd>
            </Button>
          </div>

          <div className="flex items-center gap-2.5">
            <Button size="lg" asChild className="h-10 px-5 text-sm font-bold">
              <Link to="/quiz">
                <Compass className="size-4" />
                Take Stack Quiz
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-10"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="size-5" />
              ) : (
                <Moon className="size-5" />
              )}
            </Button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 lg:px-10 lg:py-9">
          {children}
        </main>

        <footer className="border-t px-4 py-5 lg:px-10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              Free &amp; community-supported. Built to help streamers ship real games.
            </p>
            <a
              href="https://www.buymeacoffee.com/gnavadev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition-opacity hover:opacity-90"
            >
              <img
                src="https://cdn.buymeacoffee.com/buttons/v2/arial-yellow.png"
                alt="Buy Me a Coffee"
                className="h-11 w-auto rounded-lg"
              />
            </a>
          </div>
        </footer>
      </div>

      <CommandSearch
        open={cmdOpen}
        onOpenChange={setCmdOpen}
        onSelectResource={(res) => onSelectInstallResource(res)}
      />

      <InstallSheet
        resource={activeInstallResource}
        open={Boolean(activeInstallResource)}
        onOpenChange={(open) => {
          if (!open) onSelectInstallResource(null)
        }}
      />
    </div>
  )
}
