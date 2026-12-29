import { lazy, Suspense, useState } from "react"
import { HashRouter, Navigate, Route, Routes } from "react-router-dom"
import { Toaster } from "sonner"
import { AppShell } from "@/components/app-shell"
import { ThemeProvider } from "@/components/theme-provider"
import type { Resource } from "@/data/schema"
import { HomePage } from "@/pages/home-page"

const StepPage = lazy(() =>
  import("@/pages/step-page").then((m) => ({ default: m.StepPage }))
)
const FixPage = lazy(() =>
  import("@/pages/fix-page").then((m) => ({ default: m.FixPage }))
)
const QuizPage = lazy(() =>
  import("@/pages/quiz-page").then((m) => ({ default: m.QuizPage }))
)
const CatalogPage = lazy(() =>
  import("@/pages/catalog-page").then((m) => ({ default: m.CatalogPage }))
)
const PromptsPage = lazy(() =>
  import("@/pages/prompts-page").then((m) => ({ default: m.PromptsPage }))
)
const WtfPage = lazy(() =>
  import("@/pages/wtf-page").then((m) => ({ default: m.WtfPage }))
)

function RouteFallback() {
  return (
    <div className="flex min-h-[35vh] items-center justify-center text-base text-muted-foreground">
      Loading...
    </div>
  )
}

export function App() {
  const [activeInstallResource, setActiveInstallResource] =
    useState<Resource | null>(null)

  return (
    <ThemeProvider>
      <HashRouter>
        <AppShell
          activeInstallResource={activeInstallResource}
          onSelectInstallResource={setActiveInstallResource}
        >
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route
                path="/"
                element={<HomePage onOpenInstall={setActiveInstallResource} />}
              />
              <Route
                path="/step/:slug"
                element={<StepPage onOpenInstall={setActiveInstallResource} />}
              />
              <Route
                path="/fix/:slug"
                element={<FixPage onOpenInstall={setActiveInstallResource} />}
              />
              <Route
                path="/quiz"
                element={<QuizPage onOpenInstall={setActiveInstallResource} />}
              />
              <Route
                path="/catalog"
                element={<CatalogPage onOpenInstall={setActiveInstallResource} />}
              />
              <Route path="/prompts" element={<PromptsPage />} />
              <Route path="/wtf" element={<WtfPage />} />
              <Route path="/playbook" element={<Navigate to="/prompts" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </AppShell>
        <Toaster richColors position="bottom-right" />
      </HashRouter>
    </ThemeProvider>
  )
}

export default App
