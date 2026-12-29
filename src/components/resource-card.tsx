import { ExternalLink, Wrench } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Resource } from "@/data/schema"

interface ResourceCardProps {
  resource: Resource
  onOpenInstall?: (resource: Resource) => void
}

export function ResourceCard({ resource, onOpenInstall }: ResourceCardProps) {
  return (
    <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-foreground/30">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-bold leading-tight">{resource.name}</h3>
          <Badge variant="secondary" className="shrink-0 text-xs font-medium">
            {resource.tierLabel}
          </Badge>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {resource.summary}
        </p>
      </div>

      <div className="flex items-center justify-between gap-2 pt-1">
        <span className="text-xs font-medium text-muted-foreground">
          {resource.pricingLabel}
        </span>

        <div className="flex items-center gap-2">
          {resource.install && onOpenInstall ? (
            <>
              <Button
                size="sm"
                className="h-9 px-3.5 text-sm font-semibold"
                onClick={() => onOpenInstall(resource)}
              >
                <Wrench className="size-3.5" />
                Install
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="h-9 w-9 p-0"
                asChild
              >
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${resource.name}`}
                >
                  <ExternalLink className="size-4" />
                </a>
              </Button>
            </>
          ) : (
            <Button
              size="sm"
              variant="outline"
              className="h-9 px-3.5 text-sm font-medium"
              asChild
            >
              <a href={resource.url} target="_blank" rel="noopener noreferrer">
                Open
                <ExternalLink className="size-3.5" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
