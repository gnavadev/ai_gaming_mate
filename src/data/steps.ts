import { z } from "zod"
import { GameStepSchema, type GameStep } from "./schema"

const rawSteps: GameStep[] = [
  {
    slug: "idea-scope",
    order: 1,
    title: "Idea & Scope",
    shortTitle: "Idea & Scope",
    tagline: "Lock one fun 5-minute loop before writing a line of code.",
    icon: "lightbulb",
    masterPrompt: {
      label: "One-Shot Project Setup & Scope Prompt",
      tag: "Paste First",
      prompt: `Act as a senior indie game director. I want to make a [GENRE] game in [ENGINE] about [YOUR IDEA].
Before writing gameplay code:
1. Create GAME_PLAN.md with ONE 3-minute core loop, win/loss condition, and a strict CUT LIST (max 3 features for v1).
2. Create AGENTS.md with strict engine conventions, folder layout, and anti-spaghetti rules (no file over 250 lines, decoupled events/signals).
3. Scaffold the clean folder structure and a working Title -> Play -> Game Over -> Restart flow.
Use Context7 MCP if available to verify exact engine APIs. Keep everything minimal and playable right away.`,
    },
    extraPrompts: [
      {
        label: "Make My Idea Original (No Clones)",
        tag: "Design Twist",
        prompt:
          "Take my game idea ([IDEA]) and pitch 3 unique mechanical twists that make it stand out on stream and feel fresh without adding massive art or networking scope. Pick the strongest one and outline the 60-second gameplay loop.",
      },
      {
        label: "Cut Scope So I Actually Finish",
        tag: "Vertical Slice",
        prompt:
          "Audit my project and write a ruthless VERTICAL_SLICE.md: list ONLY what is required to ship 1 polished playable level to itch.io this week, and move every nice-to-have feature to a LATER.md backlog.",
      },
    ],
    quickChecklist: [
      "Define 1 core loop (Title → Play → Game Over → Instant Restart)",
      "Drop an AGENTS.md rule file in your repo root",
      "Connect Context7 MCP so AI uses current engine docs",
      "Commit to Git every 15 minutes as save points",
    ],
    recommendedResourceIds: [
      "claude-code",
      "openai-codex",
      "opencode",
      "cursor",
      "context7-mcp",
      "agents-md",
      "godot",
      "bevy",
      "love2d",
      "gdevelop",
    ],
  },
  {
    slug: "core-mechanics",
    order: 2,
    title: "Core Mechanics",
    shortTitle: "Core Mechanics",
    tagline: "Snappy movement, clean combat, zero spaghetti scripts.",
    icon: "gamepad",
    masterPrompt: {
      label: "Build Clean Core Gameplay Loop",
      tag: "Do Everything",
      prompt: `Implement the core player controller and main gameplay loop cleanly for our [ENGINE] project.
Requirements:
- Separate Input, Movement, Combat/Actions, and State into clean modular scripts using a Finite State Machine (no giant 1,000-line monolith).
- Expose key tuning values (speed, jump height, cooldowns, damage) in a config/inspector resource so I can tweak feel live.
- Add input responsiveness from day 1: coyote time (0.1s), input buffering (0.12s), crisp acceleration, and instant restart hotkey (R).
- Emit clean events/signals on every player action (move, jump, attack, hit, death) so VFX, SFX, and UI can hook in cleanly.
Run the project with our Engine MCP / Playwright MCP and fix any runtime errors before finishing.`,
    },
    extraPrompts: [
      {
        label: "Untangle My Spaghetti Controller",
        tag: "Refactor",
        prompt:
          "Refactor my player/game controller into a clean Finite State Machine with decoupled signals/events. Keep every script under 200 lines, preserve all current inspector bindings, and verify there are zero per-frame allocations.",
      },
      {
        label: "Add Smart Enemy AI Behavior",
        tag: "Enemies",
        prompt:
          "Build a reusable enemy AI state machine (Idle -> Patrol -> Telegraphed Attack -> Recover -> Hitstun) with clear wind-up tells before attacks so combat feels fair and readable.",
      },
    ],
    quickChecklist: [
      "Use a State Machine instead of nested if/else chains",
      "Expose speed/damage/gravity as tunable inspector variables",
      "Hook up your Engine MCP so AI sees live errors",
      "Make the core 30-second loop fun with placeholder shapes first",
    ],
    recommendedResourceIds: [
      "godot-mcp",
      "unity-mcp",
      "unreal-mcp",
      "roblox-studio-mcp",
      "awesome-gamedev-skills",
      "game-programming-patterns",
    ],
  },
  {
    slug: "level-design",
    order: 3,
    title: "Level Design",
    shortTitle: "Level Design",
    tagline: "Real maps, pacing, and blockouts. Stop hardcoding grids.",
    icon: "map",
    masterPrompt: {
      label: "Design & Wire Up Level Pipeline",
      tag: "Do Everything",
      prompt: `Set up a clean, repeatable level pipeline for our [ENGINE] game and build Level 1 as a playable graybox blockout.
Requirements:
- Use data-driven maps (LDtk/Tiled JSON for 2D, modular prefab/scene kit for 3D) instead of hardcoded coordinate arrays.
- Design Level 1 with clear pacing: (1) safe 10-second tutorial space showing controls naturally, (2) escalating challenge room, (3) landmark sightline leading to the goal/boss.
- Add clean spawn points, checkpoints, kill-zone respawns, and level transition triggers.
- Keep scale consistent (player height, jump reach, corridor width) so movement feels great everywhere.`,
    },
    extraPrompts: [
      {
        label: "Procedural / Replayable Room Generator",
        tag: "Roguelike",
        prompt:
          "Build a seeded procedural level/room generator using hand-crafted room templates connected by validated doors/corridors. Guarantee a playable path from Start to Exit, never overlap rooms, and display the seed so players can share runs.",
      },
      {
        label: "Add Checkpoints & Smooth Level Transitions",
        tag: "Flow",
        prompt:
          "Add checkpoint triggers, instant death-to-checkpoint respawn (<0.5s fade), and a clean LevelManager that loads the next stage without leaking old listeners or physics bodies.",
      },
    ],
    quickChecklist: [
      "2D maps: build in LDtk or Tiled (never hand-code 2D arrays)",
      "3D maps: blockout with modular kits at real metric scale (1 unit = 1m)",
      "Place a clear visual landmark so players never get lost",
      "Playtest jump distances and camera sightlines early",
    ],
    recommendedResourceIds: [
      "ldtk",
      "tiled",
      "blender-mcp",
      "kenney",
      "fab",
      "gmtk",
    ],
  },
  {
    slug: "art-visuals",
    order: 4,
    title: "Art & Visuals",
    shortTitle: "Art & Visuals",
    tagline: "Cohesive style, real lighting, and zero 'AI slop' asset clash.",
    icon: "palette",
    masterPrompt: {
      label: "Upgrade Visuals, Lighting & Style Cohesion",
      tag: "Do Everything",
      prompt: `Upgrade the visual look of this game so it looks cohesive and intentional instead of a flat prototype.
Do the following:
1. Create ART_DIRECTION.md locking a 5-color palette, lighting mood, and asset scale.
2. Overhaul scene lighting: add a directional key light with soft shadows, contrasting cool/warm ambient fill, subtle distance fog, and ACES filmic tonemapping (keep bloom subtle on emissives only).
3. Replace raw flat colors with clean materials/shaders (subtle rim lighting, ground contact shadows, crisp silhouettes separating foreground characters from backgrounds).
4. If Blender MCP is connected (3D), generate or clean up props matching my game's exact art style (ask if unclear) with proper materials, scale, and origin pivots.`,
    },
    extraPrompts: [
      {
        label: "3D Lighting & Atmosphere Overhaul",
        tag: "3D Mood",
        prompt:
          "Give this 3D scene dramatic, readable lighting: configure an HDRI skybox or gradient sky, soft directional shadows, subtle volumetric/height fog, SSAO, and color grading so the playable path pops immediately against the background.",
      },
      {
        label: "2D Sprite Outline & Readability Shader",
        tag: "2D Polish",
        prompt:
          "Add a crisp 2D readability pass: subtle 1px outline or drop shadow under characters, parallax background layers with lower contrast than foreground platforms, and a 1-frame white hit-flash shader.",
      },
    ],
    quickChecklist: [
      "Stick to ONE asset family (Kenney OR Poly Haven/Fab OR Aseprite)",
      "Fix lighting + HDRI skybox before modeling custom props",
      "Auto-rig 3D humanoids in Mixamo (no sliding T-pose capsules)",
      "Always clean up AI 3D meshes in Blender before importing",
    ],
    recommendedResourceIds: [
      "blender-mcp",
      "kenney",
      "polyhaven",
      "fab",
      "tripo3d",
      "hyper3d",
      "scenario",
      "pixellab",
      "aseprite",
      "mixamo",
    ],
  },
  {
    slug: "audio-design",
    order: 5,
    title: "Audio Design",
    shortTitle: "Audio Design",
    tagline: "Punchy SFX, randomized pitch, and clean volume sliders.",
    icon: "volume",
    masterPrompt: {
      label: "Build Complete Audio System & Hook Up SFX",
      tag: "Do Everything",
      prompt: `Build a production-clean AudioManager and wire sound hooks across our entire game.
Requirements:
- Separate Master, SFX, and Music volume buses saved automatically in player settings.
- Add \`playSFX(id, pitchJitter = 0.08, volumeJitter = 0.05)\` with voice pooling and a 50ms cooldown per sound ID so overlapping hits never clip or blow out stream speakers.
- Wire hooks for the Big 5 events: movement/footsteps, primary action (jump/shoot/swing), hit/impact, pickup/reward, and UI hover/click.
- Support smooth background music crossfades (Menu -> Gameplay -> Boss/Intensity) and ducking on pause.
If ElevenLabs MCP is connected, generate cohesive SFX files for each missing hook; otherwise list exact filenames to drop into /audio/.`,
    },
    extraPrompts: [
      {
        label: "Generate Cohesive SFX Pack (ElevenLabs MCP)",
        tag: "MCP Prompt",
        prompt:
          "Using ElevenLabs MCP, generate a matching set of short, punchy game sound effects saved to assets/audio/sfx/: 3 footstep variations, 1 jump, 1 heavy melee/shot impact, 1 coin/loot pickup, 1 damage hurt, and 2 clean UI clicks. Keep them tight with minimal tail.",
      },
      {
        label: "Add Dynamic Combat Music Swell",
        tag: "Music",
        prompt:
          "Implement adaptive music layering: play an ambient exploration loop by default and smoothly fade in a percussion/intensity layer whenever enemies aggro or boss HP is active, fading back out 4 seconds after combat ends.",
      },
    ],
    quickChecklist: [
      "Cover the Big 5 first: footsteps, action, hit, pickup, UI click",
      "Trim leading dead silence in Audacity so hits feel instant",
      "Randomize pitch (±8%) so repeated sounds aren't robotic",
      "Add Master / SFX / Music sliders in the Pause menu",
    ],
    recommendedResourceIds: [
      "suno",
      "elevenlabs-mcp",
      "jsfxr",
      "audacity",
      "fmod",
      "wwise",
    ],
  },
  {
    slug: "ui-menus",
    order: 6,
    title: "UI & Menus",
    shortTitle: "UI & Menus",
    tagline: "Crisp HUDs, responsive scaling, and real pause/settings menus.",
    icon: "layout",
    masterPrompt: {
      label: "Build Clean Responsive HUD & Menus",
      tag: "Do Everything",
      prompt: `Build a clean, commercial-feeling UI system for this game: Title Screen, Gameplay HUD, Pause Menu (Escape), Settings (Volume + Controls), and Game Over / Restart screen.
Requirements:
- Responsive anchors that look crisp at 720p, 1080p, and 1440p with 24px safe margins (zero hardcoded pixel positions).
- Max 2 readable fonts and 1 high-contrast accent color so it stays legible even on a compressed Twitch stream.
- Distinct hover, pressed, and keyboard/controller focus states with subtle scale animation and UI click SFX.
- Keep Gameplay HUD minimal: only show critical combat/goal info; animate health/resource bars smoothly with trailing damage catch-up.`,
    },
    extraPrompts: [
      {
        label: "Convert My Figma Mockup (Figma MCP)",
        tag: "MCP Prompt",
        prompt:
          "Read my Figma UI frame via Figma MCP and implement the exact layout, spacing, color tokens, and typography as responsive anchored UI in our engine, wired cleanly to live game state signals.",
      },
      {
        label: "Add Damage Numbers & Objective Popups",
        tag: "Combat HUD",
        prompt:
          "Add world-space floating damage numbers (with larger gold text for crits), an off-screen objective indicator, and a smooth boss health bar with animated delayed damage drain.",
      },
    ],
    quickChecklist: [
      "Anchor HUD to corners and test at both 720p and 1440p",
      "Use max 2 fonts and high contrast so stream viewers can read it",
      "Wire Escape to a real Pause Menu that freezes gameplay time",
      "Design complex inventories in Figma + Figma MCP first",
    ],
    recommendedResourceIds: ["figma-mcp", "kenney", "gmtk", "playwright-mcp"],
  },
  {
    slug: "juice-polish",
    order: 7,
    title: "Juice & Polish",
    shortTitle: "Juice & Polish",
    tagline: "Turn stiff prototype mechanics into something addictive to play.",
    icon: "sparkles",
    masterPrompt: {
      label: "Full Game Feel & Juice Pass",
      tag: "Do Everything",
      prompt: `Perform a focused 'Game Feel & Juice' polish pass on our core gameplay without changing underlying rules or breaking architecture:
1. Hit-Stop: add a 40ms micro-freeze on heavy hits/kills while keeping particles active.
2. Impact Flash & Knockback: 1-frame bright white flash + directional knockback impulse + burst particles on every hit.
3. Camera Trauma: decaying screen shake (trauma squared) scaled by impact strength, plus subtle camera look-ahead/smoothing.
4. Motion Curves: replace linear snaps with ease-out-back / spring tweens + squash-and-stretch on jumps, landings, and pickups.
5. Particles: subtle dust puffs on sprint/jump/land and trails on fast projectiles.
Keep every intensity knob tunable in one GameFeelConfig.`,
    },
    extraPrompts: [
      {
        label: "Make Jumping & Movement Feel Tight",
        tag: "Controls",
        prompt:
          "Tune movement feel: add 0.10s coyote time, 0.12s jump input buffer, 1.8x fall gravity multiplier, variable jump cut on early release, and responsive turn-around acceleration.",
      },
      {
        label: "Add Satisfying Loot / Score Feedback",
        tag: "Rewards",
        prompt:
          "Upgrade pickups and score events: add magnet pull toward the player, ascending pitch chime combos on rapid pickups, animated HUD counter pop, and brief celebration particles on level clear.",
      },
    ],
    quickChecklist: [
      "40ms hit-stop + 1-frame white flash on combat impacts",
      "Decaying camera trauma shake (subtle, never nauseating)",
      "Squash-and-stretch + easing curves instead of linear lerps",
      "Watch 'Juice It or Lose It' (15 mins, pays off forever)",
    ],
    recommendedResourceIds: [
      "juice-it-or-lose-it",
      "gmtk",
      "awesome-gamedev-skills",
      "jsfxr",
      "elevenlabs-mcp",
    ],
  },
  {
    slug: "multiplayer",
    order: 8,
    title: "Multiplayer",
    shortTitle: "Multiplayer",
    tagline: "Stream lobbies, co-op rooms, and server-authoritative netcode.",
    icon: "users",
    masterPrompt: {
      label: "Build Server-Authoritative Multiplayer Room",
      tag: "Do Everything",
      prompt: `Implement clean multiplayer support using [SpacetimeDB / Colyseus / FishNet / Mirror / Roblox Studio] for our game.
Requirements:
- Keep a single server-authoritative source of truth for player health, score, loot, and win conditions (never trust client-sent damage or currency).
- Send compact player inputs from clients and smoothly interpolate remote player transforms on clients.
- Build a clean Join / Create Room lobby with player nameplates, ready states, and graceful disconnect/rejoin cleanup.
- Cap room size cleanly (e.g., 4–32 players for a vertical slice) and test with 2 simultaneous local clients before adding extra features.`,
    },
    extraPrompts: [
      {
        label: "Instant Streamer Chat-Join Arena",
        tag: "Stream Mode",
        prompt:
          "Design a drop-in lobby flow for Twitch/YouTube viewers: a short 4-letter room code (or join link), automatic spectator camera when full, round timer (90 seconds), and a live Top-5 leaderboard between rounds.",
      },
      {
        label: "Add Anti-Cheat Validation Audit",
        tag: "Security",
        prompt:
          "Audit every client-to-server RPC / RemoteEvent / WebSocket message. Enforce strict server-side type checks, rate limits, cooldown checks, and range validation so nobody in chat can spoof speed, damage, or gold.",
      },
    ],
    quickChecklist: [
      "Instant 50-viewer free hosting → Roblox Studio",
      "Instant browser link for chat → Phaser/Three.js + Colyseus",
      "Unity Steam co-op/FPS → FishNet, Mirror, or Photon Fusion",
      "Never trust client-reported health, hits, or currency",
    ],
    recommendedResourceIds: [
      "spacetimedb",
      "colyseus",
      "roblox-studio",
      "roblox-studio-mcp",
      "fishnet",
      "mirror",
      "photon-fusion",
      "nakama",
    ],
  },
  {
    slug: "test-ship",
    order: 9,
    title: "Test & Ship",
    shortTitle: "Test & Ship",
    tagline: "Squash crashes, hit 60 FPS, and publish a playable link today.",
    icon: "rocket",
    masterPrompt: {
      label: "Pre-Ship QA, Performance & Export Checklist",
      tag: "Do Everything",
      prompt: `Prepare this game for a public playable release on [itch.io / Steam / Roblox / Web].
Do the following:
1. Run the game (via Playwright MCP or Engine MCP), play through Title -> Gameplay -> Pause -> Game Over -> Restart, and fix EVERY console error, null reference, or broken input state.
2. Performance audit: eliminate per-frame memory allocations, unpooled projectiles, or undisposed GPU/scene objects inside update loops.
3. Verify clean export settings: window title, icon, fullscreen toggle (F11 / Alt+Enter), proper relative asset paths, and lightweight build size.
4. Generate a short RELEASE_NOTES.md + Controls summary ready to paste onto itch.io or Steam.`,
    },
    extraPrompts: [
      {
        label: "Automated Smoke Test (Playwright MCP)",
        tag: "Web QA",
        prompt:
          "Using Playwright MCP, open my running local web game, verify zero browser console errors, click Play, send movement/action keys, take a screenshot of the active canvas, and verify the Game Over / Restart loop works cleanly.",
      },
      {
        label: "Kill Lag Spikes & Frame Drops",
        tag: "60 FPS",
        prompt:
          "Profile and audit every update/physics/render loop in this codebase. Fix uncached component lookups, object allocation spikes, missing object pooling, and heavy collision checks so frame times stay flat.",
      },
    ],
    quickChecklist: [
      "Test Title → Play → Pause → Game Over → Restart with zero errors",
      "Verify relative asset paths work in an exported build (not just editor)",
      "Ship a free playable Web/PC build on itch.io before Steam",
      "Add a clear 3-line Controls legend on the title screen",
    ],
    recommendedResourceIds: [
      "itch-io",
      "playwright-mcp",
      "godot-mcp",
      "unity-mcp",
      "roblox-studio-mcp",
      "context7-mcp",
    ],
  },
]

export const GAME_STEPS: GameStep[] = z.array(GameStepSchema).parse(rawSteps)

export const STEP_BY_SLUG: Record<string, GameStep> = Object.fromEntries(
  GAME_STEPS.map((s) => [s.slug, s])
)
