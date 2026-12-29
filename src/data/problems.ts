import { z } from "zod"
import { ProblemGuideSchema, type ProblemGuide } from "./schema"

const rawProblems: ProblemGuide[] = [
  {
    slug: "looks-like-trash",
    title: "My game looks like trash",
    shortTitle: "Looks like trash",
    tagline: "Fix flat lighting, ugly shading, and clashing placeholder art fast.",
    icon: "palette",
    masterPrompt: {
      label: "All-In-One Visual, Shading & Lighting Upgrade",
      tag: "Paste This",
      prompt: `Inspect my project's engine, dimension (2D/2.5D/3D), and current visual style first, then do a cohesive visual upgrade that matches MY game's style:
1. Lock a clean 5-color palette and remove clashing placeholder colors or mismatched primitives.
2. Overhaul lighting & atmosphere: add a clear key light with soft shadows, contrasting cool/warm ambient fill, subtle distance or volumetric fog, and ACES filmic tonemapping (keep bloom subtle on bright emissives only).
3. Upgrade materials & shading to match my chosen aesthetic (e.g. PBR, cel/toon shading, pixel-art readability outlines, or retro dithering; ask me if unclear, otherwise match existing assets).
4. Add foreground/background separation (rim lighting, contact shadows, or parallax contrast) so characters, enemies, and interactive objects pop immediately on screen.
5. Tell me the exact asset pack or Blender/Aseprite workflow to swap out remaining placeholders cleanly.`,
    },
    extraPrompts: [
      {
        label: "Generate Matching Props via Blender MCP",
        tag: "3D Props",
        prompt:
          "Inspect my game's current visual style (or ask me my art style: realistic, stylized, PS1 retro, anime, low-poly, etc.). Using Blender MCP, create a matching set of 5 environment props with appropriate materials/textures, centered bottom pivots, clean topology, and consistent real-world scale, ready to export for my engine.",
      },
      {
        label: "Add Atmosphere, Fog & Post-Processing",
        tag: "Post-FX",
        prompt:
          "Add a clean, performance-friendly post-processing & atmosphere pass tailored to my game's mood: ACES filmic tonemapping, subtle color grading, gentle emissive-only bloom, ambient occlusion (SSAO) for grounded shadows, and subtle depth/volumetric fog. Keep everything tunable in one environment preset.",
      },
    ],
    quickChecklist: [
      "Stick to ONE art style & asset family (never mix 5 random AI styles)",
      "Fix lighting + skybox + fog BEFORE modeling new props",
      "Pick a deliberate shading style below (Toon, PBR, Retro/PS1, Rim light)",
      "Add subtle ACES tonemapping + contact shadows so objects feel grounded",
    ],
    shaderGuide: [
      {
        name: "Cel / Toon Shading",
        fpsCost: "Low FPS Cost",
        looksLike: "Clean flat bands of light & shadow + optional crisp dark outlines (Zelda, Borderlands, anime vibe).",
        bestFor: "Stylized 3D or 2.5D games that want to look awesome without spending months on photoreal textures.",
        prompt:
          "Add a clean Cel / Toon shader to our characters and props with 2–3 crisp shadow bands, tinted shadow color (never muddy pure black), subtle specular highlight, and an optional thin silhouette outline. Match our current engine and keep it fast.",
      },
      {
        name: "PBR (Physically Based Rendering)",
        fpsCost: "Medium FPS Cost",
        looksLike: "Realistic metal, wood, stone, and fabric that reflect light naturally using Albedo, Roughness & Normal maps.",
        bestFor: "Realistic 3D games, shooters, horror, and worlds using Fab Megascans or Poly Haven textures.",
        prompt:
          "Audit our materials and upgrade them to proper PBR setup (Albedo, Roughness, Metallic, Normal maps) paired with an HDRI environment reflection map so metals gleam and matte surfaces stay soft instead of looking like shiny plastic.",
      },
      {
        name: "Rim Light (Fresnel) & Outlines",
        fpsCost: "Low FPS Cost",
        looksLike: "Subtle glowing edge highlight around characters, enemies, and loot pickups.",
        bestFor: "ANY 2D or 3D game where characters blend into dark hallways or busy floors on stream.",
        prompt:
          "Add a subtle Fresnel rim-light (or 2D outline/drop-shadow) shader on the player, enemies, and interactive pickups so they read clearly against dark or busy backgrounds without looking neon.",
      },
      {
        name: "Volumetric Fog & God Rays",
        fpsCost: "Medium FPS Cost",
        looksLike: "Visible beams of sunlight, flashlights, or torches cutting through dusty air and mist.",
        bestFor: "Horror, dungeons, forests, sci-fi corridors. Instant cinema mood with minimal effort.",
        prompt:
          "Set up subtle volumetric fog and directional light shafts (god rays) appropriate for our engine and scene scale, with clean density/distance knobs so it adds depth without washing out visibility or tanking FPS.",
      },
      {
        name: "Baked Lighting vs. Real-Time GI (Lumen)",
        fpsCost: "Medium FPS Cost",
        looksLike: "Soft, natural light bouncing off colored walls onto nearby surfaces instead of pitch-black fake shadows.",
        bestFor: "Baked lightmaps = blazing fast for static levels; Real-time GI (UE5 Lumen / Godot SDFGI) = dynamic day/night & destructible worlds.",
        prompt:
          "Inspect our level lighting and set up proper Global Illumination for our engine (baked lightmaps for static scenes for max FPS, or dynamic GI like Lumen/SDFGI if lights move) so shadows have soft natural bounce color instead of pure black.",
      },
      {
        name: "Ray Tracing vs. Path Tracing",
        fpsCost: "Heavy FPS Cost",
        looksLike: "Ray Tracing = mirror-accurate reflections & shadows; Path Tracing = full Pixar-movie bounced light (very GPU-heavy).",
        bestFor: "High-end PC showcases & cinematic trailers. Tip: for indie gameplay, good art direction + fog + baked/screen-space reflections beat raw path tracing on 90% of players' PCs.",
        prompt:
          "Evaluate whether our game benefits from hardware ray-traced reflections/shadows or if we should use fast approximations (SSR, reflection probes, baked GI) with an optional Graphics Quality toggle so both RTX GPUs and normal laptops hit 60+ FPS.",
      },
      {
        name: "Retro / PS1 / CRT / Dither Shader",
        fpsCost: "Low FPS Cost",
        looksLike: "Crisp low-res rendering, subtle color banding/dithering, or CRT scanlines (Lethal Company, Signalis, Buckshot Roulette vibe).",
        bestFor: "Indie horror, boomer shooters & solo projects. Turns simple models into an iconic deliberate art style overnight.",
        prompt:
          "Add an optional stylized retro post-processing pass (clean pixel/resolution scaling, subtle color quantization/dithering, and optional toggleable CRT vignette) with intensity sliders so simple assets look intentionally stylized.",
      },
      {
        name: "Water, Foliage & Wind Shaders",
        fpsCost: "Low FPS Cost",
        looksLike: "Gently swaying grass/trees, rippling reflective water, and animated glowing surfaces.",
        bestFor: "Bringing dead, frozen outdoor or fantasy worlds to life in 5 minutes.",
        prompt:
          "Add lightweight vertex wind sway for foliage/banners and a clean stylized or realistic water shader (depth foam edge + gentle normal ripples) matching our game's art style and engine.",
      },
    ],
    recommendedResourceIds: [
      "blender-mcp",
      "polyhaven",
      "kenney",
      "fab",
      "shadertoy",
      "scenario",
      "pixellab",
      "aseprite",
      "tripo3d",
      "hyper3d",
    ],
  },
  {
    slug: "lags-bad-fps",
    title: "My game lags / terrible FPS",
    shortTitle: "Lags / bad FPS",
    tagline: "Fix stutters, FPS drops after 5 minutes, draw calls & memory leaks.",
    icon: "gauge",
    masterPrompt: {
      label: "Full Performance, Lag & Memory Leak Audit",
      tag: "Paste This",
      prompt: `My game has lag spikes, low FPS, or slows down over time. Profile and fix the real bottlenecks in this codebase:
1. Update Loops: audit every frame/physics update function and eliminate O(N^2) all-vs-all loops, per-frame object allocations, uncached node/component lookups, and string building every tick.
2. Object Pooling & Leaks: add object pooling for frequently spawned bullets/enemies/particles, and ensure destroyed objects clean up event listeners, timers, and GPU resources (geometries/materials/textures).
3. Draw Calls & Assets: flag duplicate unique materials that break batching/instancing and oversized uncompressed textures (e.g. 4K PNGs on tiny props/icons).
4. Heavy Graphics: check shadow resolution, post-processing, and real-time GI/ray-tracing settings and add clean Low / Medium / High graphics presets.
List the exact bottlenecks found, fix them cleanly, and verify FPS stability.`,
    },
    extraPrompts: [
      {
        label: "Add Object Pooling for Bullets & Enemies",
        tag: "Kill Stutters",
        prompt:
          "Replace repeated instantiate/destroy calls for our projectiles, hit effects, and spawned enemies with a clean reusable Object Pool so heavy combat waves never cause garbage-collection lag spikes.",
      },
      {
        label: "Optimize Draw Calls & Spatial Checks",
        tag: "Scale Up",
        prompt:
          "Optimize our scene for hundreds of active entities: replace all-vs-all distance loops with spatial grid/physics layer queries, share materials across repeated props for GPU instancing/batching, and disable updates on far off-screen entities.",
      },
    ],
    quickChecklist: [
      "Never instantiate/destroy 100 bullets a second. Pool & reuse them.",
      "Stop checking every enemy against every other enemy every frame",
      "Share materials across identical props so the GPU batches draw calls",
      "Shrink giant 4K textures on tiny props & add a Graphics Quality setting",
    ],
    recommendedResourceIds: [
      "godot-mcp",
      "unity-mcp",
      "playwright-mcp",
      "game-programming-patterns",
    ],
  },
  {
    slug: "animations-broken",
    title: "Animations look broken / T-posing",
    shortTitle: "Broken animations",
    tagline: "Fix T-poses, ice-skating feet, twisted rigs, and snappy transitions.",
    icon: "person",
    masterPrompt: {
      label: "Fix Character Rigging, Transitions & Animation State",
      tag: "Paste This",
      prompt: `Inspect my character/enemy animation setup in this project (2D sprites or 3D rigged meshes) and fix broken or stiff animations:
1. Build a clean Animation State Machine (Idle, Move, Jump/Fall, Attack, Hurt, Death) with proper crossfade blending (or crisp 2D frame timing) so animations never freeze, snap harshly, or lock up mid-action.
2. Sync movement speed with walk/run animation playback rate (or fix root motion vs code-driven velocity) so characters stop sliding like they're on ice.
3. Ensure attack/action animations cleanly trigger hitboxes on the active strike frames and always return to Idle/Move when finished (never stuck forever).
4. If using 3D rigged assets (Mixamo / Blender / AI 3D), check skeleton retargeting, root orientation, and scale so characters stop T-posing or sinking into the floor.`,
    },
    extraPrompts: [
      {
        label: "Fix AI 3D Mesh Rigging & Mixamo Export",
        tag: "3D Rigging",
        prompt:
          "Give me a clean step-by-step Blender / engine checklist and script fixes to repair a broken 3D character rig (twisted shoulders, T-pose stuck, wrong forward axis, or sinking feet) so Mixamo or Cascadeur animations play cleanly in my engine.",
      },
      {
        label: "Crisp 2D Sprite Flip & Hit Frame Timing",
        tag: "2D Sprites",
        prompt:
          "Fix my 2D sprite animation controller: eliminate jitter when flipping left/right, lock pixel snapping so sprites never blur, trigger attack hitboxes on exact animation frames, and add clean squash-and-stretch on landing.",
      },
    ],
    quickChecklist: [
      "Match walk animation speed to actual move speed (kills ice-skating)",
      "Use crossfade blending (0.1s–0.15s) between 3D Idle/Run/Attack states",
      "Auto-rig clean humanoids in Mixamo; fix physics/foot-locking in Cascadeur",
      "Always align character pivot at the feet (Y=0) so they don't float or sink",
    ],
    recommendedResourceIds: [
      "mixamo",
      "cascadeur",
      "blender",
      "blender-mcp",
      "aseprite",
      "pixellab",
      "tripo3d",
    ],
  },
  {
    slug: "particles-vfx-weak",
    title: "Particles & VFX look weak",
    shortTitle: "Weak particles/VFX",
    tagline: "Replace ugly default white squares with punchy impacts, trails & atmosphere.",
    icon: "flame",
    masterPrompt: {
      label: "Upgrade Particles & VFX Across the Game",
      tag: "Paste This",
      prompt: `Inspect our game's art style and engine, then build a reusable VFX system that replaces flat/missing effects with cohesive particles:
1. Replace raw default square particles with proper soft/stylized textures (sparks, dust puffs, smoke wisps, hit rings) matching our art style.
2. Add animated size-over-lifetime, opacity fade-out, velocity damping, and color gradient ramps (bright hot core -> cooler fade) so every burst feels alive.
3. Wire clean one-shot pooled VFX hooks for: movement/landing dust, attack trails/muzzle flash, directional hit sparks, explosions/death bursts, and pickup sparkles.
4. Add subtle ambient world particles (floating dust motes, embers, rain, or leaves matching our setting) capped cleanly so FPS stays locked.`,
    },
    extraPrompts: [
      {
        label: "Add Weapon Trails & Projectile Impacts",
        tag: "Combat VFX",
        prompt:
          "Add crisp melee swing ribbons/trails (or projectile tracer trails) plus directional surface impact sparks and a brief dynamic point-light flash on muzzle/spell casts that fades out over 0.1s.",
      },
      {
        label: "Add Ambient Weather / Dust Atmosphere",
        tag: "World Mood",
        prompt:
          "Create a lightweight player-following ambient particle system (e.g., drifting dust, snow, rain, or glowing embers matching our level theme) that stays around the camera with tiny GPU overhead.",
      },
    ],
    quickChecklist: [
      "Never leave default un-textured white squares. Use soft circles, streaks, or pixel dots.",
      "Always animate Size + Alpha fade-out over lifetime (never pop out suddenly)",
      "Pair bright impact sparks with a 0.08s flash light for instant punch",
      "Pool one-shot particle emitters and cap max particles so combat never lags",
    ],
    recommendedResourceIds: [
      "shadertoy",
      "kenney",
      "blender",
      "aseprite",
      "juice-it-or-lose-it",
    ],
  },
  {
    slug: "clipping-physics",
    title: "Clipping through walls / janky physics",
    shortTitle: "Clipping / physics",
    tagline: "Stop falling through floors, teleporting through walls, and unfair hitboxes.",
    icon: "box",
    masterPrompt: {
      label: "Fix Wall Clipping, Tunneling & Hitboxes",
      tag: "Paste This",
      prompt: `My game has physics/collision bugs (clipping through walls, falling through floors, snagging on edges, or unfair hitboxes). Audit and fix them cleanly:
1. Stop moving physical actors by raw position teleports. Use the engine's physics controller / swept collision movement inside the fixed physics step.
2. Enable Continuous Collision Detection (CCD) or raycast/shapecast sweeps on fast projectiles, dashes, and high-speed falls so nothing tunnels through thin walls.
3. Clamp frame delta (\`dt <= 0.05s\`) so alt-tabbing or lag spikes never launch players through the floor.
4. Clean up collision layers/masks (Player, Enemy, World, Projectiles, Triggers) and make player hurtboxes slightly forgiving (10–15% smaller than visuals) so hits always feel fair.`,
    },
    extraPrompts: [
      {
        label: "Debug Collision Shapes Visually",
        tag: "Hitbox Debug",
        prompt:
          "Add a dev toggle key (F3) that draws visible collision boxes, attack hitboxes, and raycasts on screen in distinct colors so I can immediately spot misaligned colliders.",
      },
      {
        label: "Fix Slope Sliding & Getting Stuck on Edges",
        tag: "Movement Fix",
        prompt:
          "Fix character movement on slopes, stairs, and tile corners: use capsule/rounded colliders instead of sharp catching boxes, add proper slope-angle limits, and stop players from sliding down gentle ramps when standing still.",
      },
    ],
    quickChecklist: [
      "Turn on Continuous Collision Detection (CCD) for fast bullets & dashes",
      "Never move physics characters by overwriting raw position coordinates",
      "Clamp delta time (`dt <= 0.05`) so alt-tabbing doesn't break floors",
      "Make player hurtboxes slightly smaller than the visual sprite/mesh",
    ],
    recommendedResourceIds: [
      "godot-mcp",
      "unity-mcp",
      "unreal-mcp",
      "roblox-studio-mcp",
      "context7-mcp",
    ],
  },
  {
    slug: "camera-awful",
    title: "Camera feels awful / jitters / clips",
    shortTitle: "Camera feels awful",
    tagline: "Kill 1-frame stutter, wall clipping, motion sickness, and bad framing.",
    icon: "camera",
    masterPrompt: {
      label: "Fix Camera Jitter, Wall Clipping & Feel",
      tag: "Paste This",
      prompt: `Fix our game camera so it feels smooth, readable, and rock-solid:
1. Fix Jitter: align camera tracking with physics interpolation / late-update so moving characters never stutter by 1 frame.
2. Fix Wall Clipping (3D) or Out-of-Bounds (2D): add spring-arm / sphere-cast collision pull-in so the 3D camera never clips behind walls, or clean camera bounds clamping for 2D levels.
3. Smooth Framing: add exponential frame-rate-independent damping, subtle look-ahead in the movement/aim direction, and sensible FOV (plus an FOV slider in settings to prevent motion sickness).
4. Clean Shake: drive screen shake from a decaying trauma value (squared) with an accessibility toggle in settings.`,
    },
    extraPrompts: [
      {
        label: "Fix Mouse Look & Controller Aim Sensitivity",
        tag: "Controls",
        prompt:
          "Fix camera mouse/gamepad look: separate frame-rate-independent horizontal/vertical sensitivity, clamp vertical pitch cleanly (-85° to +85°), lock/unlock cursor properly on Pause, and add an Invert Y option.",
      },
    ],
    quickChecklist: [
      "Update camera in LateUpdate (or use physics interpolation) to kill jitter",
      "Use a SpringArm / sphere-cast so 3D cameras never clip inside walls",
      "Always use frame-rate-independent smoothing (not raw `lerp(a, b, 0.1)`)",
      "Add FOV + Mouse Sensitivity + Screen Shake sliders in Settings",
    ],
    recommendedResourceIds: ["gmtk", "juice-it-or-lose-it", "context7-mcp"],
  },
  {
    slug: "enemies-stuck",
    title: "Enemies are dumb / get stuck on walls",
    shortTitle: "Enemies get stuck",
    tagline: "Fix broken pathfinding, doorway traffic jams, and unfair cheap hits.",
    icon: "bot",
    masterPrompt: {
      label: "Upgrade Enemy Pathfinding & Combat AI",
      tag: "Paste This",
      prompt: `Fix our enemy/NPC AI so they navigate cleanly and feel fun to fight:
1. Pathfinding: use the engine's NavMesh / A* grid properly. Throttle path recalculations (e.g. every 0.25s or when target moves >1 unit, NEVER every single frame!) and add local separation so enemies don't stack into one blob or jam doorways.
2. Unstuck Safeguard: detect when a chasing enemy hasn't moved for 0.8s and apply a clean steering sidestep or repath.
3. Readable Combat States: build a clean State Machine (Idle -> Alert -> Chase -> Telegraphed Wind-Up -> Attack -> Cooldown/Recover -> Hitstun) with a clear visual + audio tell before every attack so players can actually dodge or parry.`,
    },
    extraPrompts: [
      {
        label: "Add Enemy Variety Without Huge Code",
        tag: "Enemy Types",
        prompt:
          "Make our enemy AI data-driven (using config/resource presets) so we can easily tune 3 distinct archetypes from the same clean base: Fast Chaser, Ranged Kiter (keeps distance), and Heavy Telegraphed Bruiser.",
      },
    ],
    quickChecklist: [
      "Recalculate enemy paths every ~0.25s, NEVER every single frame",
      "Add separation steering so 10 enemies don't merge into 1 stacked sprite",
      "Always give attacks a 0.3s–0.6s wind-up telegraph (flash + sound)",
      "Add an unstuck timer if an enemy gets wedged on a level corner",
    ],
    recommendedResourceIds: [
      "awesome-gamedev-skills",
      "game-programming-patterns",
      "gmtk",
      "context7-mcp",
    ],
  },
  {
    slug: "ai-breaks-code",
    title: "My AI keeps breaking my code",
    shortTitle: "AI breaks my code",
    tagline: "Stop hallucinated APIs, spaghetti rewrites, and 20-agent chaos.",
    icon: "bug",
    masterPrompt: {
      label: "Stop-the-Spiral Diagnostic & Stabilization Prompt",
      tag: "Paste This",
      prompt: `STOP rewriting files randomly. Let's stabilize this project cleanly:
1. Read the exact error/bug using our Engine MCP (or stack trace) and explain the root cause in 3 short bullet points.
2. Verify exact API signatures for our engine version via Context7 MCP before editing any code.
3. Propose the smallest surgical fix without breaking unrelated systems, and wait for my OK before editing.
4. After fixing, create/update AGENTS.md with strict project rules so future edits never hallucinate old APIs or create giant 1,000-line monolith scripts.`,
    },
    extraPrompts: [
      {
        label: "Split Giant Spaghetti File Cleanly",
        tag: "Clean Up",
        prompt:
          "Split this oversized script into clean single-responsibility files (<200 lines each) using a Finite State Machine and decoupled events/signals. Preserve all existing scene/inspector bindings.",
      },
      {
        label: "Set Up Git Save Point & Auto-Check Hook",
        tag: "Safety Net",
        prompt:
          "Check `git status`, add a proper engine `.gitignore`, commit our working build as a clean save point, and show me a simple post-edit build check command so we catch compile errors immediately.",
      },
    ],
    quickChecklist: [
      "Install Context7 MCP (kills outdated engine API hallucinations)",
      "Connect your Engine MCP so AI reads real console errors",
      "Run 1–2 focused agents max (stop spawning 20+ chaotic agents)",
      "Commit working states to Git every 15 minutes as save slots",
    ],
    recommendedResourceIds: [
      "context7-mcp",
      "agents-md",
      "godot-mcp",
      "unity-mcp",
      "unreal-mcp",
      "roblox-studio-mcp",
      "playwright-mcp",
      "awesome-gamedev-skills",
    ],
  },
  {
    slug: "feels-stiff",
    title: "My game feels stiff & soulless",
    shortTitle: "Feels stiff & boring",
    tagline: "Add weight, snappy controls, hit-stop, and tactile feedback fast.",
    icon: "sparkles",
    masterPrompt: {
      label: "Instant 'Game Juice' Upgrade Prompt",
      tag: "Paste This",
      prompt: `My game technically works, but feels stiff and lifeless. Upgrade game feel while keeping our core rules intact:
1. Responsive Controls: add 0.10s coyote time, 0.12s action/jump input buffering, snappy acceleration/deceleration, and asymmetrical gravity if jumping is used.
2. Combat / Action Weight: add 40ms hit-stop freeze on big impacts, 1-frame bright hit flash, knockback impulse, hit sparks, and subtle decaying camera shake.
3. Alive Motion: replace linear snaps with ease-out-back / spring tweens and gentle squash-and-stretch on actions and pickups.
4. Audio Hooks: wire pitch-randomized (±8%) SFX triggers for every player action, hit, pickup, and menu click.`,
    },
    extraPrompts: [
      {
        label: "Make Controls Feel Snappy & Forgiving",
        tag: "Controls",
        prompt:
          "Audit our player input handling and movement curves: eliminate sluggish startup lag, add input buffering for attacks/dashes/jumps, and expose speed/acceleration/friction knobs in one config file so I can tune feel live.",
      },
    ],
    quickChecklist: [
      "Add 40ms hit-stop + 1-frame white flash on hits",
      "Add coyote time (0.1s) & input buffering (0.12s)",
      "Use easing curves + squash-and-stretch instead of stiff linear lerps",
      "Watch 'Juice It or Lose It' (15 mins)",
    ],
    recommendedResourceIds: [
      "juice-it-or-lose-it",
      "gmtk",
      "jsfxr",
      "elevenlabs-mcp",
      "awesome-gamedev-skills",
    ],
  },
  {
    slug: "ui-scuffed",
    title: "UI & menus look scuffed",
    shortTitle: "Scuffed UI / menus",
    tagline: "Fix overlapping text, broken screen sizes, and missing pause/settings.",
    icon: "layout",
    masterPrompt: {
      label: "Responsive HUD, Pause & Settings Overhaul",
      tag: "Paste This",
      prompt: `Fix and polish our game UI so it looks clean and works at every resolution (720p, 1080p, 1440p, ultrawide):
1. Replace hardcoded pixel positions with proper viewport corner/edge anchors and 24px safe margins so nothing overlaps or clips off screen.
2. Build clean Title Screen, minimal Gameplay HUD, Pause Menu (Escape/Start freezes gameplay time properly), Settings (Master/SFX/Music sliders + Fullscreen + Sensitivity), and Game Over / Instant Restart.
3. Use max 2 readable fonts, high contrast for stream legibility, and clear hover/focus/pressed button states with UI click SFX.
4. Support full keyboard + gamepad menu navigation (no getting trapped without a mouse).`,
    },
    extraPrompts: [
      {
        label: "Implement My Figma Mockup (Figma MCP)",
        tag: "Figma MCP",
        prompt:
          "Read my Figma UI frame via Figma MCP and build it in our engine using responsive anchored containers, exact spacing/typography tokens, and clean bindings to live game state.",
      },
    ],
    quickChecklist: [
      "Anchor UI to screen corners and test at both 720p and 1440p",
      "Max 2 readable fonts + high contrast so viewers on phones can read HUD",
      "Wire Escape to a real Pause Menu that actually pauses physics & timers",
      "Design complex menus in Figma + Figma MCP before coding",
    ],
    recommendedResourceIds: ["figma-mcp", "kenney", "gmtk", "playwright-mcp"],
  },
  {
    slug: "audio-sucks",
    title: "Audio sucks / silent / clips ears",
    shortTitle: "Audio sucks",
    tagline: "Fix dead silence, delayed hits, ear-bleed volume spikes, and boring loops.",
    icon: "volume",
    masterPrompt: {
      label: "Production AudioManager & Anti-Clipping Fix",
      tag: "Paste This",
      prompt: `Fix our game's audio setup so it sounds crisp, responsive, and never blows out stream speakers:
1. Build a centralized AudioManager with separate Master, SFX, and Music buses saved in user settings.
2. Add \`playSFX(id, pitchJitter = 0.08, volumeJitter = 0.05)\` with voice pooling and a 50ms cooldown per sound so rapid hits never distort or clip ears.
3. Wire clean hooks for the Big 5 sounds: footsteps/movement, primary action, hit/impact, pickup/reward, and UI clicks, plus smooth music crossfades.
4. If web-based, cleanly unlock Web Audio on the first click/keypress so audio never stays muted.`,
    },
    extraPrompts: [
      {
        label: "Generate Matching SFX (ElevenLabs MCP)",
        tag: "SFX Gen",
        prompt:
          "Using ElevenLabs MCP, generate a matching set of tight game SFX for our game's theme (3 footsteps, 1 jump/dash, 1 heavy impact, 1 pickup chime, 1 hurt sound, 2 UI clicks) with minimal dead air so they feel snappy.",
      },
    ],
    quickChecklist: [
      "Trim leading dead silence in Audacity so impact sounds feel instant",
      "Randomize pitch ±8% and limit overlapping identical SFX",
      "Use Suno for fast music themes, jsfxr for retro SFX, ElevenLabs for foley",
      "Add Master / SFX / Music volume sliders in Settings",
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
    slug: "saves-broken",
    title: "Saves & inventory keep breaking",
    shortTitle: "Saves keep breaking",
    tagline: "Stop corrupted save files, lost progress, and item duplication bugs.",
    icon: "save",
    masterPrompt: {
      label: "Bulletproof Versioned Save & Inventory System",
      tag: "Paste This",
      prompt: `Fix our save/load and inventory system so updates never corrupt player saves or duplicate items:
1. Serialize clean plain data (JSON with a \`saveVersion\` number). NEVER serialize raw live engine nodes/components directly.
2. Write atomic saves (write to temp file, then swap) with defensive defaults when loading older save versions so adding new fields never crashes old saves.
3. Keep one clean Inventory/Progression data model that validates item IDs, max stack counts, and prevents negative currency or item duplication on rapid clicks.
4. Add a simple 'Reset Save' button in Settings and test Save -> Quit -> Reload cleanly.`,
    },
    extraPrompts: [
      {
        label: "Add Auto-Save Indicator & Multiple Slots",
        tag: "Polish",
        prompt:
          "Add 3 save slots (showing playtime + current level) plus automatic checkpoint saving with a subtle non-intrusive 'Saving...' corner icon.",
      },
    ],
    quickChecklist: [
      "Always include a `saveVersion` number inside your JSON save file",
      "Never crash if a field is missing; fall back to safe default values",
      "Save clean IDs & numbers, never raw live scene objects",
      "Test Save → Close Game → Reopen before shipping",
    ],
    recommendedResourceIds: [
      "awesome-gamedev-skills",
      "game-programming-patterns",
      "nakama",
      "spacetimedb",
    ],
  },
  {
    slug: "multiplayer-desync",
    title: "Multiplayer desyncs / chat cheats",
    shortTitle: "Multiplayer desync",
    tagline: "Fix teleporting players, broken lobbies, and viewers spoofing 999k gold.",
    icon: "users",
    masterPrompt: {
      label: "Fix Desync, Interpolation & Anti-Cheat Authority",
      tag: "Paste This",
      prompt: `Audit and fix our multiplayer networking so players stay in sync and nobody can cheat:
1. Server Authority: move ALL health, damage, cooldowns, score, and currency checks to the server/host. Treat every client message as untrusted input (type-check, rate-limit, clamp ranges).
2. Smooth Remote Movement: stop snapping remote players directly to raw network packets. Add lightweight snapshot interpolation so movement looks silky even at 100ms ping.
3. Clean Lifecycle: handle player join mid-match, disconnect cleanup (despawn ghost avatars), and clean room reset between rounds without leaking listeners.`,
    },
    extraPrompts: [
      {
        label: "Build Drop-In Streamer Chat Lobby",
        tag: "Stream Mode",
        prompt:
          "Build a streamer-friendly lobby flow: short 4-letter join code (or instant link), clear player cap with automatic spectator mode when full, ready countdown, and clean rematch button.",
      },
    ],
    quickChecklist: [
      "Never let the client tell the server 'I dealt 9999 damage' or 'I have 1M gold'",
      "Interpolate remote players smoothly instead of snapping positions",
      "Use proven netcode (Roblox, Colyseus, SpacetimeDB, FishNet, Mirror), never raw DIY sockets",
      "Test with 2 local windows open at once + simulate 100ms latency",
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
    slug: "export-crashes",
    title: "Works in editor, breaks on export",
    shortTitle: "Breaks on export",
    tagline: "Fix black screens on itch.io, missing files in .exe builds & the 15-min wall.",
    icon: "package",
    masterPrompt: {
      label: "Fix Export Crashes & Ship-Ready Build Audit",
      tag: "Paste This",
      prompt: `My game runs in the editor, but breaks or shows a black screen when exported (or I'm stuck trying to ship a real build). Audit and fix everything needed to ship:
1. Paths & Case Sensitivity: find every hardcoded local path, dynamically loaded string path, or mismatched filename capitalization (breaks on Web/Linux/itch.io!) and fix them cleanly.
2. Startup & Error Logs: ensure missing optional config/save files never crash startup, and verify Title -> Play -> Pause -> Game Over -> Restart works in a clean production build.
3. Scope Lockdown: if unfinished, write a short SHIP_PLAN.md listing ONLY the 5 tiny tasks left to publish a playable vertical slice tonight.
4. Give me exact export settings (window title, icon, fullscreen toggle, zip structure for itch.io / Steam / Web).`,
    },
    extraPrompts: [
      {
        label: "Smoke-Test Exported Web Build (Playwright MCP)",
        tag: "Auto QA",
        prompt:
          "Serve my production build folder locally and use Playwright MCP to open it, check for ANY 404 asset loads or console errors, click Play, test controls, and take a screenshot to verify it renders properly.",
      },
    ],
    quickChecklist: [
      "Fix filename capitalization (Windows ignores it; Web/itch.io/Linux crashes!)",
      "Never reference files outside your project folder or via raw magic strings",
      "Test your exported build in a brand-new folder (or Incognito browser)",
      "Ship ONE finished 5-minute loop to itch.io before starting a new game",
    ],
    recommendedResourceIds: [
      "itch-io",
      "playwright-mcp",
      "godot-mcp",
      "unity-mcp",
      "roblox-studio-mcp",
    ],
  },
]

export const PROBLEMS: ProblemGuide[] = z
  .array(ProblemGuideSchema)
  .parse(rawProblems)

export const PROBLEM_BY_SLUG: Record<string, ProblemGuide> = Object.fromEntries(
  PROBLEMS.map((p) => [p.slug, p])
)
