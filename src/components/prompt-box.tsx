import { useState } from "react"
import { Check, Copy, Terminal } from "lucide-react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { PromptItem } from "@/data/schema"
import { cn } from "@/lib/utils"

interface PromptBoxProps {
  item: PromptItem
  featured?: boolean
}

export function PromptBox({ item, featured = false }: PromptBoxProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.prompt)
      setCopied(true)
      toast.success("Copied! Paste it right into your AI tool.")
      setTimeout(() => setCopied(false), 1800)
    } catch {
      toast.error("Could not copy to clipboard")
    }
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border bg-card",
        featured && "border-foreground/30 shadow-sm"
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-muted/40 px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <Terminal className="size-4 text-muted-foreground" />
          <span className="text-base font-bold">{item.label}</span>
          <Badge variant="secondary" className="text-xs font-medium">
            {item.tag}
          </Badge>
        </div>

        <Button
          size="default"
          variant={featured ? "default" : "outline"}
          onClick={handleCopy}
          className="h-10 px-4 text-sm font-semibold"
        >
          {copied ? (
            <>
              <Check className="size-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="size-4" />
              Copy Prompt
            </>
          )}
        </Button>
      </div>

      <pre className="max-h-80 overflow-auto whitespace-pre-wrap bg-zinc-950 p-5 font-mono text-sm leading-relaxed text-zinc-100">
        <code>{item.prompt}</code>
      </pre>
    </div>
  )
}
