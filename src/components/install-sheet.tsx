import { useState } from "react"
import { Check, Copy, Download, ExternalLink, Terminal } from "lucide-react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { AiClient, Resource } from "@/data/schema"
import {
  AI_CLIENT_META,
  generateSingleResourceSnippet,
} from "@/lib/config-generator"
import { triggerTextDownload } from "@/lib/pack-exporter"

const CLIENTS: AiClient[] = [
  "cursor",
  "claude-code",
  "codex",
  "opencode",
  "windsurf",
  "antigravity",
  "vscode",
]

interface InstallSheetProps {
  resource: Resource | null
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultClient?: AiClient
}

export function InstallSheet({
  resource,
  open,
  onOpenChange,
  defaultClient = "cursor",
}: InstallSheetProps) {
  const [client, setClient] = useState<AiClient>(defaultClient)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  if (!resource) return null

  const { command, json } = generateSingleResourceSnippet(resource, client)
  const clientMeta = AI_CLIENT_META[client]
  const fileExt = clientMeta.format === "toml" ? "toml" : "json"

  const handleCopy = async (text: string, key: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      toast.success(`Copied ${label}`)
      setTimeout(() => setCopiedKey(null), 1800)
    } catch {
      toast.error("Could not access clipboard")
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="p-0">
        <SheetHeader className="border-b px-6 py-5">
          <div className="flex flex-wrap items-center gap-2 pr-6">
            <Badge variant="secondary">{resource.tierLabel}</Badge>
            <Badge variant="outline">{resource.pricingLabel}</Badge>
          </div>
          <SheetTitle className="mt-1 text-xl">{resource.name}</SheetTitle>
          <SheetDescription className="text-sm">{resource.summary}</SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 px-6 py-5">
          <div className="space-y-5 pb-8">
            {resource.install && (
              <>
                {resource.install.prerequisites.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-muted-foreground">
                      Needs:
                    </span>
                    {resource.install.prerequisites.map((req) => (
                      <Badge key={req} variant="outline" className="text-xs">
                        {req}
                      </Badge>
                    ))}
                  </div>
                )}

                {(command || json) && (
                  <div className="space-y-3">
                    <Tabs
                      value={client}
                      onValueChange={(v) => setClient(v as AiClient)}
                    >
                      <TabsList className="h-auto w-full flex-wrap justify-start gap-1">
                        {CLIENTS.map((c) => (
                          <TabsTrigger key={c} value={c} className="text-xs">
                            {AI_CLIENT_META[c].label}
                          </TabsTrigger>
                        ))}
                      </TabsList>

                      <TabsContent value={client} className="space-y-4 pt-2">
                        <p className="text-sm text-muted-foreground">
                          Paste into{" "}
                          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                            {clientMeta.configPath}
                          </code>
                        </p>

                        {command && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5 text-sm font-semibold">
                                <Terminal className="size-4" /> Terminal Command
                              </span>
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-8 text-xs font-semibold"
                                onClick={() => handleCopy(command, "cmd", "command")}
                              >
                                {copiedKey === "cmd" ? (
                                  <Check className="size-3.5" />
                                ) : (
                                  <Copy className="size-3.5" />
                                )}
                                Copy
                              </Button>
                            </div>
                            <pre className="overflow-x-auto rounded-xl border bg-zinc-950 p-3.5 font-mono text-xs text-zinc-100">
                              <code>{command}</code>
                            </pre>
                          </div>
                        )}

                        {json && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold">
                                Config ({clientMeta.format.toUpperCase()})
                              </span>
                              <div className="flex items-center gap-1.5">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="h-8 text-xs font-semibold"
                                  onClick={() => handleCopy(json, "json", "config")}
                                >
                                  {copiedKey === "json" ? (
                                    <Check className="size-3.5" />
                                  ) : (
                                    <Copy className="size-3.5" />
                                  )}
                                  Copy
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-8 text-xs"
                                  onClick={() => {
                                    triggerTextDownload(
                                      `${resource.id}-mcp.${fileExt}`,
                                      json
                                    )
                                    toast.success(`Saved ${resource.id}-mcp.${fileExt}`)
                                  }}
                                >
                                  <Download className="size-3.5" />
                                  Save
                                </Button>
                              </div>
                            </div>
                            <pre className="overflow-x-auto rounded-xl border bg-zinc-950 p-3.5 font-mono text-xs text-zinc-100">
                              <code>{json}</code>
                            </pre>
                          </div>
                        )}
                      </TabsContent>
                    </Tabs>
                  </div>
                )}

                <Separator />

                <div className="space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    How to connect
                  </p>
                  <ol className="space-y-2.5 text-sm">
                    {resource.install.setupSteps.map((step, idx) => (
                      <li key={step} className="flex gap-3">
                        <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md bg-muted font-mono text-xs font-semibold">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed text-muted-foreground">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </>
            )}

            <Separator />

            <div className="flex flex-wrap gap-2">
              <Button size="lg" asChild className="flex-1">
                <a href={resource.url} target="_blank" rel="noopener noreferrer">
                  Open Official Link
                  <ExternalLink className="size-4" />
                </a>
              </Button>
              {resource.docsUrl && (
                <Button size="lg" asChild variant="outline">
                  <a href={resource.docsUrl} target="_blank" rel="noopener noreferrer">
                    Docs
                    <ExternalLink className="size-4" />
                  </a>
                </Button>
              )}
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  )
}
