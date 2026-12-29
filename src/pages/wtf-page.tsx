import { Link } from "react-router-dom"
import { ArrowRight, Compass, HelpCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { WTF_ENTRIES } from "@/data/wtf"

export function WtfPage() {
  return (
    <div className="space-y-8 pb-14">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <HelpCircle className="size-4" />
            Zero Tech Jargon
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            WTF IS THIS?
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
            Every scary AI &amp; game-dev word on this site, explained like you&apos;re 5.
          </p>
        </div>

        <Button size="lg" className="h-12 px-6 text-base font-semibold" asChild>
          <Link to="/quiz">
            <Compass className="size-5" />
            Take the 30s Stack Quiz
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {WTF_ENTRIES.map((entry) => (
          <div
            key={entry.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border bg-card p-6"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-2xl font-bold tracking-tight">{entry.term}</h2>
                <span className="text-xs font-medium text-muted-foreground">
                  {entry.aka}
                </span>
              </div>

              <p className="text-base font-semibold text-foreground leading-snug">
                {entry.oneLiner}
              </p>

              <div className="rounded-xl border bg-muted/40 p-4 space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Explain like I&apos;m 5
                </p>
                <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
                  {entry.likeYour5}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">Why care: </span>
                {entry.whyYouCare}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {entry.examples.map((ex) => (
                <Badge key={ex} variant="secondary" className="px-2.5 py-1 text-xs">
                  {ex}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
