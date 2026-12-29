import { z } from "zod"
import { StarterTemplateSchema, type StarterTemplate } from "./schema"

const rawTemplates: StarterTemplate[] = [
  {
    id: "godot-4-rules",
    name: "Godot 4 Rules",
    engine: "godot",
    filename: "AGENTS.md",
    targetPath: "AGENTS.md",
    description: "Stops Godot 3 hallucinations, enforces typed GDScript and clean signals.",
    content: `# Godot 4.x Game Dev Rules

## Syntax Guardrails
- Target **Godot 4.x** ONLY. Never use Godot 3 syntax (\`KinematicBody2D\`, \`yield\`, \`export var\`, \`onready var\`).
- Use \`CharacterBody2D\`/\`3D\`, \`move_and_slide()\`, \`await\`, \`@export\`, \`@onready\`, \`create_tween()\`.
- Static typing on all variables, parameters, and return types.

## Clean Structure
- Call down, signal up: child nodes emit typed \`signal\`s instead of \`get_parent().get_parent()\`.
- Keep scripts under ~250 lines using a Finite State Machine.
- Cache nodes with \`@onready\`. Never call \`get_node()\` inside \`_process()\` or \`_physics_process()\`.
- Verify unfamiliar APIs with Context7 MCP before writing code.
`,
  },
  {
    id: "unity-6-rules",
    name: "Unity 6 (C#) Rules",
    engine: "unity",
    filename: "AGENTS.md",
    targetPath: "AGENTS.md",
    description: "No per-frame lag, clean C# folders, ScriptableObject stats.",
    content: `# Unity 6 (C#) Game Dev Rules

## Performance
- Zero per-frame allocations: never call \`GetComponent\`, \`FindObjectOfType\`, or LINQ inside \`Update()\` / \`FixedUpdate()\`.
- Cache references in \`Awake()\`. Subscribe events in \`OnEnable()\` and unsubscribe in \`OnDisable()\`.
- Use \`ObjectPool<T>\` for bullets, enemies, and hit sparks.

## Clean Structure
- Organize by feature: \`Assets/Scripts/<Feature>/\`.
- Put tunable weapon/enemy stats in \`ScriptableObject\` assets.
- Use Unity MCP to read live console errors and Context7 MCP for Unity 6 APIs.
`,
  },
  {
    id: "unreal-5-rules",
    name: "Unreal Engine 5 Rules",
    engine: "unreal",
    filename: "AGENTS.md",
    targetPath: "AGENTS.md",
    description: "UE5 naming rules, UPROPERTY crash safety, fast C++ compiles.",
    content: `# Unreal Engine 5 Rules

## C++ Safety
- Use Epic prefixes: \`A\` (Actor), \`U\` (UObject), \`F\` (Struct), \`E\` (Enum), \`b\` (bool).
- Mark every \`UObject*\` pointer with \`UPROPERTY()\` (or \`TObjectPtr<T>\`) so Garbage Collection never crashes.
- Use forward declarations in \`.h\` files and \`#include\` in \`.cpp\` files.
- Always check \`IsValid(Target)\` before dereferencing.

## Architecture
- Core systems in C++; expose \`BlueprintCallable\` hooks for VFX, SFX, and animations.
- Use Enhanced Input System, not legacy mappings.
`,
  },
  {
    id: "roblox-luau-rules",
    name: "Roblox Studio (Luau) Rules",
    engine: "roblox",
    filename: "AGENTS.md",
    targetPath: "AGENTS.md",
    description: "Anti-cheat server checks + modern strict Luau.",
    content: `# Roblox Studio (Luau) Rules

## Anti-Cheat (Server Authority)
- Never trust the client. Validate ALL damage, gold, purchases, and cooldowns in \`ServerScriptService\`.
- Type-check and clamp every \`RemoteEvent.OnServerEvent\` argument.
- Shared modules in \`ReplicatedStorage\`, UI/VFX in \`StarterPlayerScripts\`.

## Modern Luau
- Put \`--!strict\` at the top of every script.
- Use \`task.wait()\`, \`task.spawn()\`, \`task.delay()\` instead of deprecated \`wait()\`/\`spawn()\`.
- Use built-in Roblox Studio MCP playtests to catch runtime errors.
`,
  },
  {
    id: "web-phaser-three-rules",
    name: "Web Games (Phaser / Three.js) Rules",
    engine: "web",
    filename: "AGENTS.md",
    targetPath: "AGENTS.md",
    description: "Clean TypeScript, zero GPU leaks, Playwright screenshot checks.",
    content: `# Web Game Dev (TypeScript) Rules

## Stability & Memory
- Strict TypeScript: no \`any\` on entity states.
- Clamp frame delta (\`Math.min(dt, 0.05)\`) so tab-switching never breaks physics.
- Phaser: clean up listeners/timers in scene \`shutdown\`.
- Three.js / Babylon.js: call \`.dispose()\` on removed meshes/materials.

## Stream Ready
- Add a clean 1-click Play overlay so browser audio unlocks properly.
- Keep asset size small (<15MB) for instant chat clicks.
- Use Playwright MCP to verify zero console errors and inspect live screenshots.
`,
  },
  {
    id: "bevy-rust-rules",
    name: "Bevy (Rust ECS) Rules",
    engine: "bevy",
    filename: "AGENTS.md",
    targetPath: "AGENTS.md",
    description: "Clean Rust ECS plugins, states, and fast dev compile settings.",
    content: `# Bevy (Rust ECS) Game Dev Rules

## ECS Architecture
- Split features into modular \`Plugin\` structs (\`PlayerPlugin\`, \`CombatPlugin\`, \`UiPlugin\`, \`AudioPlugin\`).
- Drive game flow with a \`States\` enum (\`Menu\`, \`Playing\`, \`Paused\`, \`GameOver\`) and \`DespawnOnExit\` / cleanup systems.
- Keep components small and single-purpose; use \`EventReader\` / \`EventWriter\` (or \`Observer\` triggers) to connect gameplay to VFX and SFX.

## Workflow
- Use Context7 MCP to match the exact Bevy crate version in \`Cargo.toml\` (Bevy APIs change between minor versions!).
- Run \`cargo check\` after every edit via hooks/terminal so compile errors are fixed immediately.
`,
  },
  {
    id: "love2d-lua-rules",
    name: "LÖVE / Love2D (Lua) Rules",
    engine: "love2d",
    filename: "AGENTS.md",
    targetPath: "AGENTS.md",
    description: "Simple, fast Lua 2D structure (like Balatro) without global mess.",
    content: `# LÖVE / Love2D (Lua) Game Dev Rules

## Clean Lua Structure
- Keep \`main.lua\` tiny and delegate to clean scene modules (\`scenes/menu.lua\`, \`scenes/game.lua\`, \`scenes/gameover.lua\`).
- Avoid globals: declare everything \`local\` and return module tables cleanly.
- Clamp \`dt = math.min(dt, 0.05)\` inside \`love.update(dt)\`.
- Use \`love.graphics.setDefaultFilter("nearest", "nearest")\` for crisp pixel art.
`,
  },
  {
    id: "game-feel-juice-skill",
    name: "Game Feel & Juice Skill",
    engine: "any",
    filename: "SKILL.md",
    targetPath: ".agents/skills/game-feel-juice/SKILL.md",
    description: "Universal SKILL.md teaching your AI hit-stop, coyote time, screenshake & audio punch.",
    content: `---
name: game-feel-juice
description: Upgrades stiff gameplay with coyote time, input buffering, hit-stop, impact flash, camera trauma shake, easing curves, and pitch-varied SFX. Use whenever implementing or polishing movement, combat, UI, or pickups.
---

# Game Feel & Juice Checklist

- **Controls:** 0.10s coyote time, 0.12s jump/action input buffer, 1.8x fall gravity, snappy acceleration.
- **Combat:** 40ms hit-stop freeze, 1-frame white hit flash, knockback, hit sparks, decaying camera shake (\`trauma * trauma\`).
- **Motion:** Ease-out-back / spring tweens + squash-and-stretch instead of linear snaps.
- **Audio:** Randomize SFX pitch ±8% and cap overlapping identical sounds.
`,
  },
]

export const STARTER_TEMPLATES: StarterTemplate[] = z
  .array(StarterTemplateSchema)
  .parse(rawTemplates)
