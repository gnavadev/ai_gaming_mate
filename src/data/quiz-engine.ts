import { RESOURCE_BY_ID } from "./resources"
import { STARTER_TEMPLATES } from "./starter-templates"
import type {
  AiClient,
  EngineTag,
  PromptItem,
  Resource,
  StarterTemplate,
} from "./schema"
import { AI_CLIENT_META } from "@/lib/config-generator"

export type QuizDimension =
  | "2d-pixel"
  | "2d-art"
  | "2.5d"
  | "3d-stylized"
  | "3d-realistic"
export type QuizGenre =
  | "rpg"
  | "fps"
  | "platformer"
  | "roguelike"
  | "cozy-sim"
  | "horror"
  | "multiplayer-mmo"
export type QuizPlatform = "web" | "pc" | "roblox" | "mobile"
export type QuizScope = "weekend" | "indie" | "nocode"
export type QuizEnginePref = "auto" | EngineTag

export interface QuizAnswers {
  dimension: QuizDimension
  genre: QuizGenre
  platform: QuizPlatform
  aiClient: AiClient
  scope: QuizScope
  enginePref: QuizEnginePref
}

export const DEFAULT_QUIZ_ANSWERS: QuizAnswers = {
  dimension: "3d-stylized",
  genre: "roguelike",
  platform: "pc",
  aiClient: "cursor",
  scope: "weekend",
  enginePref: "auto",
}

const DIM_NAMES: Record<QuizDimension, string> = {
  "2d-pixel": "2D Pixel Art",
  "2d-art": "2D Illustrated / Vector",
  "2.5d": "2.5D / Isometric",
  "3d-stylized": "3D Stylized / Low-Poly",
  "3d-realistic": "3D Realistic",
}

const GENRE_NAMES: Record<QuizGenre, string> = {
  rpg: "RPG",
  fps: "FPS / Shooter",
  platformer: "Platformer",
  roguelike: "Roguelike / Arcade",
  "cozy-sim": "Cozy / Sim / Strategy",
  horror: "Horror / Survival",
  "multiplayer-mmo": "Multiplayer / Co-op / Chat Arena",
}

const PLATFORM_NAMES: Record<QuizPlatform, string> = {
  web: "Web Browser",
  pc: "PC (Steam / itch.io)",
  roblox: "Roblox",
  mobile: "Mobile",
}

export interface QuizRecommendation {
  engineTag: EngineTag
  primaryEngine: Resource
  runnerUpEngine?: Resource
  engineReason: string
  realityCheck?: {
    title: string
    message: string
  }
  masterPrompt: PromptItem
  followUpPrompts: PromptItem[]
  mcpServers: Resource[]
  skills: Resource[]
  artAndLevelTools: Resource[]
  audioTools: Resource[]
  multiplayerTools: Resource[]
  learningResources: Resource[]
  starterTemplates: StarterTemplate[]
}

function pick(ids: string[]): Resource[] {
  const seen = new Set<string>()
  const out: Resource[] = []
  for (const id of ids) {
    if (seen.has(id)) continue
    const r = RESOURCE_BY_ID[id]
    if (r) {
      seen.add(id)
      out.push(r)
    }
  }
  return out
}

export function buildRecommendation(answers: QuizAnswers): QuizRecommendation {
  const { dimension, genre, platform, scope, enginePref } = answers

  let engineTag: EngineTag = "godot"
  let primaryEngineId = "godot"
  let runnerUpEngineId: string | undefined = "unity"
  let engineReason = ""

  if (enginePref !== "auto" && enginePref !== "any") {
    engineTag = enginePref
    if (enginePref === "web") {
      primaryEngineId =
        dimension === "2d-pixel" || dimension === "2d-art" ? "phaser" : "threejs"
      runnerUpEngineId =
        dimension === "2d-pixel" || dimension === "2d-art" ? "kaplay" : "babylonjs"
      engineReason = "Instant browser link for chat + super clean TypeScript for AI."
    } else if (enginePref === "godot") {
      primaryEngineId = "godot"
      runnerUpEngineId = "love2d"
      engineReason = "100% free, opens in 2 seconds, and AI writes crisp GDScript."
    } else if (enginePref === "unity") {
      primaryEngineId = "unity"
      runnerUpEngineId = "godot"
      engineReason = "Huge C# ecosystem, mobile support, and proven indie multiplayer."
    } else if (enginePref === "unreal") {
      primaryEngineId = "unreal-engine"
      runnerUpEngineId = "unity"
      engineReason = "Lumen 3D lighting + Fab Megascans look studio-grade fast."
    } else if (enginePref === "roblox") {
      primaryEngineId = "roblox-studio"
      runnerUpEngineId = "threejs"
      engineReason = "Free 50-player multiplayer servers + built-in official MCP."
    } else if (enginePref === "bevy") {
      primaryEngineId = "bevy"
      runnerUpEngineId = "godot"
      engineReason = "100% code-driven Rust engine. AI controls everything with zero editor clicking."
    } else if (enginePref === "love2d") {
      primaryEngineId = "love2d"
      runnerUpEngineId = "godot"
      engineReason = "Dead-simple Lua 2D framework (made Balatro). Zero bloat, instant runs."
    } else if (enginePref === "gdevelop") {
      primaryEngineId = "gdevelop"
      runnerUpEngineId = "godot"
      engineReason = "Visual drag-and-drop game maker. Easiest path if you don't want to touch code."
    }
  } else {
    if (scope === "nocode" && platform !== "roblox") {
      engineTag = "gdevelop"
      primaryEngineId = "gdevelop"
      runnerUpEngineId = "godot"
      engineReason = "Visual drag-and-drop events. Build & export 2D/3D games without writing code."
    } else if (platform === "roblox") {
      engineTag = "roblox"
      primaryEngineId = "roblox-studio"
      runnerUpEngineId = "threejs"
      engineReason = "Free instant 50-player servers + built-in official MCP server."
    } else if (platform === "web") {
      engineTag = "web"
      if (dimension === "2d-pixel" || dimension === "2d-art") {
        primaryEngineId = scope === "weekend" ? "kaplay" : "phaser"
        runnerUpEngineId = scope === "weekend" ? "phaser" : "godot"
        engineReason =
          scope === "weekend"
            ? "KAPLAY is the fastest fun JS 2D library. Drop a playable link in chat in minutes."
            : "Phaser 3 + TypeScript is the rock-solid web 2D standard for commercial browser games."
      } else {
        primaryEngineId = scope === "indie" ? "babylonjs" : "threejs"
        runnerUpEngineId = scope === "indie" ? "threejs" : "playcanvas"
        engineReason =
          scope === "indie"
            ? "Babylon.js gives you built-in 3D physics, GUI, audio & inspector right in the browser."
            : "Three.js + TypeScript is the fastest way to ship 3D browser games with AI."
      }
    } else if (dimension === "3d-realistic" && platform === "pc") {
      engineTag = "unreal"
      primaryEngineId = "unreal-engine"
      runnerUpEngineId = "unity"
      engineReason = "Unmatched realistic 3D lighting (Lumen) + Fab Megascans out of the box."
    } else if (
      dimension === "2d-pixel" &&
      genre === "roguelike" &&
      scope === "weekend" &&
      platform === "pc"
    ) {
      engineTag = "love2d"
      primaryEngineId = "love2d"
      runnerUpEngineId = "godot"
      engineReason = "LÖVE (the Lua engine behind Balatro) has zero editor friction, so AI builds 2D roguelikes insanely fast."
    } else if (platform === "mobile" || (genre === "multiplayer-mmo" && scope === "indie")) {
      engineTag = "unity"
      primaryEngineId = "unity"
      runnerUpEngineId = "bevy"
      engineReason = "Proven industry standard for mobile shipping & commercial indie multiplayer."
    } else {
      engineTag = "godot"
      primaryEngineId = "godot"
      runnerUpEngineId = dimension.startsWith("3d") ? "bevy" : "love2d"
      engineReason = "100% free, tiny download, super clean GDScript that AI agents nail."
    }
  }

  let realityCheck: QuizRecommendation["realityCheck"] | undefined
  if (genre === "multiplayer-mmo" && scope !== "indie") {
    realityCheck = {
      title: "MMO Reality Check",
      message:
        "Don't build WoW in a weekend! Start with ONE shared 10–30 player room using Roblox, Colyseus, or SpacetimeDB.",
    }
  } else if (genre === "multiplayer-mmo") {
    realityCheck = {
      title: "Multiplayer Tip",
      message:
        "Build a solid 4-player vertical slice (1 room, 1 enemy, saved stats) using SpacetimeDB, FishNet, or Nakama before expanding.",
    }
  } else if (
    engineTag === "unreal" &&
    (dimension === "2d-pixel" || dimension === "2d-art" || platform === "web")
  ) {
    realityCheck = {
      title: "Engine Mismatch",
      message:
        "Unreal Engine 5 is massive overkill for 2D or browser games. Godot 4, Love2D, or Phaser will be 10x faster.",
    }
  }

  const mcpIds: string[] = ["context7-mcp"]
  if (engineTag === "godot") mcpIds.push("godot-mcp")
  if (engineTag === "unity") mcpIds.push("unity-mcp")
  if (engineTag === "unreal") mcpIds.push("unreal-mcp")
  if (engineTag === "roblox") mcpIds.push("roblox-studio-mcp")
  if (engineTag === "web") mcpIds.push("playwright-mcp")

  if (
    dimension === "2.5d" ||
    dimension === "3d-stylized" ||
    dimension === "3d-realistic"
  ) {
    mcpIds.push("blender-mcp")
  }
  if (genre === "rpg" || genre === "cozy-sim" || scope === "indie") {
    mcpIds.push("figma-mcp")
  }
  if (
    dimension === "3d-realistic" ||
    genre === "horror" ||
    genre === "fps" ||
    genre === "rpg"
  ) {
    mcpIds.push("elevenlabs-mcp")
  }

  const skillIds = ["agents-md", "skills-sh", "awesome-gamedev-skills", "agentskills-spec"]
  if (answers.aiClient === "cursor") {
    skillIds.unshift("awesome-cursorrules")
  }

  const artIds: string[] = []
  if (dimension === "2d-pixel") {
    artIds.push("pixellab", "aseprite", "kenney", "ldtk", "tiled")
  } else if (dimension === "2d-art") {
    artIds.push("scenario", "kenney", "ldtk", "tiled")
  } else if (dimension === "2.5d") {
    artIds.push("blender", "kenney", "polyhaven", "pixellab", "tiled")
  } else if (dimension === "3d-stylized") {
    artIds.push("kenney", "tripo3d", "blender", "polyhaven", "mixamo", "meshy")
  } else {
    artIds.push("fab", "polyhaven", "hyper3d", "tripo3d", "blender", "mixamo")
  }

  const audioIds: string[] = ["suno", "jsfxr", "audacity", "elevenlabs-mcp"]
  if (scope === "indie") {
    audioIds.push("fmod")
    if (dimension === "3d-realistic" || genre === "horror" || genre === "fps") {
      audioIds.push("wwise")
    }
  }

  const mpIds: string[] = []
  if (genre === "multiplayer-mmo" || platform === "roblox") {
    if (engineTag === "unity") {
      mpIds.push("spacetimedb", "fishnet", "mirror", "photon-fusion", "nakama")
    } else if (engineTag === "web") {
      mpIds.push("colyseus", "spacetimedb", "nakama")
    } else if (engineTag === "roblox") {
      mpIds.push("roblox-studio-mcp")
    } else {
      mpIds.push("spacetimedb", "nakama", "colyseus")
    }
  }

  const learningIds = ["juice-it-or-lose-it", "gmtk", "game-programming-patterns"]
  if (platform !== "roblox") learningIds.unshift("itch-io")

  const starterTemplates = STARTER_TEMPLATES.filter(
    (t) => t.engine === engineTag || t.engine === "any"
  )

  const primaryEngine = RESOURCE_BY_ID[primaryEngineId]!
  const mcpServers = pick(mcpIds)
  const artAndLevelTools = pick(artIds)
  const audioTools = pick(audioIds)
  const multiplayerTools = pick(mpIds)
  const clientMeta = AI_CLIENT_META[answers.aiClient]

  const mcpList = mcpServers.map((m) => m.name).join(", ")
  const artList = artAndLevelTools.slice(0, 3).map((a) => a.name).join(", ")
  const audioList = audioTools.slice(0, 3).map((a) => a.name).join(", ")
  const mpLine =
    multiplayerTools.length > 0
      ? `\n- Multiplayer: ${multiplayerTools.slice(0, 2).map((m) => m.name).join(" / ")} (keep server authoritative so players can't cheat).`
      : ""

  const scopeLine =
    scope === "indie"
      ? "Set up clean scalable folders for a full commercial indie release."
      : "Build ONE tight, super fun 5-minute vertical slice (Title -> Play -> Game Over -> Instant Restart)."

  const masterPrompt: PromptItem = {
    label: `Copy & Paste Into ${clientMeta.label} (Handles Everything)`,
    tag: "Master Setup Prompt",
    prompt: `You are my lead game engineer. Set up and build a ${DIM_NAMES[dimension]} ${GENRE_NAMES[genre]} game using ${primaryEngine.name} for ${PLATFORM_NAMES[platform]}.

MY STACK:
- AI Harness / Tool: ${clientMeta.label} (config: ${clientMeta.configPath})
- Engine: ${primaryEngine.name}
- MCPs to connect/use: ${mcpList}
- Art & Levels: ${artList} (stick to ONE cohesive style, no ugly mixed placeholders)
- Audio & Music: ${audioList}${mpLine}

DO EVERYTHING IN ORDER:
1. Create AGENTS.md with strict ${primaryEngine.name} rules (clean small files <200 lines, decoupled events/signals, zero laggy loops) and add .agents/skills/game-feel-juice/SKILL.md.
2. Create/update ${clientMeta.configPath} for my MCPs (use Context7 MCP to verify exact ${primaryEngine.name} APIs).
3. Write a tiny 1-page GAME_PLAN.md. ${scopeLine}
4. Scaffold the project and build a working playable prototype with snappy controls, clean lighting, readable HUD, pitch-varied SFX hooks, and Title -> Play -> Pause -> Game Over -> Restart.
5. Run the game, fix every error, and tell me the next 3 fun things to add.`,
  }

  const followUpPrompts: PromptItem[] = [
    {
      label: "Make It Look Good",
      tag: "Visuals",
      prompt: `Upgrade visuals in our ${DIM_NAMES[dimension]} ${primaryEngine.name} game: lock a 5-color palette, add clean lighting + shadows + subtle fog, and set up asset slots for ${artList}.`,
    },
    {
      label: "Add Feel, Music & SFX",
      tag: "Juice",
      prompt: `Add game feel to our ${GENRE_NAMES[genre]}: 40ms hit-stop, 1-frame hit flash, subtle camera shake, easing curves, and an AudioManager with ±8% pitch variation ready for ${audioList}.`,
    },
    {
      label: "Test & Ship Build",
      tag: "Ship It",
      prompt: `Playtest our ${primaryEngine.name} game for ${PLATFORM_NAMES[platform]}: test Title -> Play -> Pause -> Game Over -> Restart with zero errors, fix frame drops, and prep the final export.`,
    },
  ]

  return {
    engineTag,
    primaryEngine,
    runnerUpEngine: runnerUpEngineId ? RESOURCE_BY_ID[runnerUpEngineId] : undefined,
    engineReason,
    realityCheck,
    masterPrompt,
    followUpPrompts,
    mcpServers,
    skills: pick(skillIds),
    artAndLevelTools,
    audioTools,
    multiplayerTools,
    learningResources: pick(learningIds),
    starterTemplates,
  }
}
