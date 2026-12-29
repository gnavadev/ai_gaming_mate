# gAIming mate

A clean, copy-first dashboard for streamers and vibe-coders making games with AI. Built with **Vite + React + TypeScript + Tailwind CSS v4 + shadcn/ui**.

## Features
- **Every Step of Making a Game (1-9):** Dedicated menus for *Idea & Scope*, *Core Mechanics*, *Level Design*, *Art & Visuals*, *Audio Design*, *UI & Menus*, *Juice & Polish*, *Multiplayer*, and *Test & Ship*, each starting with a **1-click Copy Master Prompt** + verified tools/MCPs.
- **14 Quick Fixes:** Instant menus for *Looks like trash* (with a Shaders & Lighting cheat sheet), *Lags / bad FPS*, *Broken animations*, *Weak particles/VFX*, *Clipping / physics*, *Camera feels awful*, *Enemies get stuck*, *AI breaks my code*, *Feels stiff & boring*, *Scuffed UI*, *Audio sucks*, *Saves keep breaking*, *Multiplayer desync*, and *Breaks on export*.
- **30s Stack Quiz (`/quiz`):** Generates a **tailored "Do Everything" Master Prompt** for Cursor, Claude Code, OpenAI Codex, OpenCode, Windsurf, Antigravity, or VS Code, plus follow-up prompts, combined MCP config, and a downloadable Starter Pack (`.zip`).
- **WTF IS THIS (`/wtf`):** Explains Harnesses, MCP, Skills, AGENTS.md, Hooks, Worktrees, Shaders, Volumetrics, Ray/Path Tracing, Draw Calls, and Git like you're 5.

## Run Locally

```bash
npm run dev
```

## Scripts
- `npm run dev`: Start Vite dev server
- `npm run build`: Strict TypeScript check (`tsc -b`) + production build
- `npm run verify-links`: Live HTTP check of all external links in `src/data/resources.ts`

## Deploy to GitHub Pages
This repo includes `.github/workflows/deploy.yml` for automatic deploys on every push to `main`:
1. Push this project to a GitHub repository on the `main` branch.
2. In your GitHub repo, go to **Settings -> Pages -> Build and deployment -> Source** and pick **GitHub Actions**.
3. Wait ~1 minute for the **Deploy to GitHub Pages** workflow in the **Actions** tab to finish, and your live URL will appear right there!
