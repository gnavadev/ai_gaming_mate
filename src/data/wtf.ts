import { z } from "zod"
import { WtfEntrySchema, type WtfEntry } from "./schema"

const rawWtfEntries: WtfEntry[] = [
  {
    id: "harness",
    term: "AI Coding Harness",
    aka: "Claude Code, Codex, OpenCode, Cursor",
    oneLiner: "The app that lets an AI actually touch your files, run your game, and fix its own mistakes.",
    likeYour5:
      "ChatGPT in a browser is a chef trapped behind glass yelling recipes at you. A Harness puts the chef INSIDE your kitchen with real knives, an oven, and permission to taste the soup.",
    whyYouCare:
      "Stop copy-pasting code from a browser tab. A harness edits files, runs your game, reads errors, and fixes bugs automatically.",
    examples: ["Claude Code", "OpenAI Codex", "OpenCode", "Cursor", "Windsurf"],
  },
  {
    id: "mcp",
    term: "MCP Server",
    aka: "Model Context Protocol",
    oneLiner: "USB plugs that give your AI hands and eyes inside other apps.",
    likeYour5:
      "Without MCP, your AI is blindfolded. It can only type code and guess what Blender or Godot looks like. Plug in Blender MCP or Unity MCP and suddenly the AI can open Blender, move lights, and see your game errors.",
    whyYouCare:
      "No more taking 40 screenshots of red errors. Plug in Context7 MCP + your Engine MCP once and your AI gets 10x smarter.",
    examples: ["Blender MCP", "Unity MCP", "Godot MCP", "Roblox Built-In MCP", "Context7 MCP"],
  },
  {
    id: "skills",
    term: "Agent Skills",
    aka: "SKILL.md / skills.sh",
    oneLiner: "Reusable recipe cards you drop into your project folder.",
    likeYour5:
      "Instead of explaining 'make jumping feel snappy with coyote time and screen shake' 50 times, you hand the AI one recipe card called SKILL.md. Whenever you ask for combat or movement, it reads the card automatically.",
    whyYouCare:
      "One terminal command (`npx skills add`) teaches your AI real pro game-dev habits forever.",
    examples: ["skills.sh", "agentskills.io", "Awesome GameDev Skills"],
  },
  {
    id: "agents-md",
    term: "AGENTS.md / Rules",
    aka: ".cursor/rules / CLAUDE.md",
    oneLiner: "House rules taped to the fridge so your AI stops doing dumb stuff.",
    likeYour5:
      "It's a tiny note taped to the fridge that says: 'We use Godot 4, NOT Godot 3. Keep files short. Never put heavy math inside the frame loop.' Every AI reads this note before touching your game.",
    whyYouCare:
      "Prevents the #1 vibe-coding disaster: AI writing outdated code or turning your whole game into one giant broken 2,000-line file.",
    examples: ["AGENTS.md", ".cursor/rules/*.mdc", "CLAUDE.md"],
  },
  {
    id: "hooks",
    term: "Hooks",
    aka: "Auto-Checks / Guardrails",
    oneLiner: "Automatic alarm bells that run right after the AI edits a file.",
    likeYour5:
      "Imagine a kitchen timer that automatically checks if the food is burnt every time the chef puts down the pan. If a script breaks the build, a Hook catches it instantly and tells the AI to fix it before you even see it.",
    whyYouCare:
      "Stops the AI from saying 'All done!' when your game doesn't even launch.",
    examples: ["Auto-run compiler on save", "Auto-run Playwright screenshot check"],
  },
  {
    id: "worktrees",
    term: "Worktrees & Sub-Agents",
    aka: "Parallel AI Helpers",
    oneLiner: "Separate desks so two AI helpers don't ruin each other's work.",
    likeYour5:
      "If you tell 20 chefs to chop onions on ONE tiny cutting board, everyone gets stabbed (we've all seen this on stream). Git Worktrees give each helper chef their own separate kitchen table, then you merge the good food back together.",
    whyYouCare:
      "Use 1–2 helpers max on separate tasks (e.g. one on UI, one on sound) instead of spawning 25 chaotic agents at once.",
    examples: ["Git Worktrees", "Sub-agents in Claude Code / Codex / OpenCode"],
  },
  {
    id: "visual-loop",
    term: "Visual Feedback Loop",
    aka: "Giving Your AI Eyes",
    oneLiner: "Letting the AI launch your game and look at real screenshots.",
    likeYour5:
      "Asking a blindfolded painter to fix crooked text is painful. With Playwright MCP or Engine MCP screenshots, the AI opens your game, takes a picture, sees the overlapping button, and fixes it itself.",
    whyYouCare:
      "Cuts UI and camera debugging time by 80%.",
    examples: ["Playwright MCP", "Unity / Godot / Roblox MCP playtests"],
  },
  {
    id: "context",
    term: "Context (and Context7)",
    aka: "AI Short-Term Memory",
    oneLiner: "Everything the AI can currently hold in its head at once.",
    likeYour5:
      "Think of your AI's brain like a small backpack. Stuff 50 random files inside and it forgets what game it's making. Context7 hands it ONLY the exact up-to-date manual page it needs right this second.",
    whyYouCare:
      "Start a fresh chat for new features, and install Context7 MCP so the AI always knows the newest engine updates.",
    examples: ["Context7 MCP", "Starting fresh chats per feature"],
  },
  {
    id: "engine",
    term: "Game Engine",
    aka: "Godot, Unity, Unreal, Bevy, Love2D, GDevelop",
    oneLiner: "The box that draws graphics, runs physics, and plays sound 60 times a second.",
    likeYour5:
      "You don't build a car by mining iron ore. A game engine already has wheels, gravity, lighting, and controllers built in, so you just build the fun game on top.",
    whyYouCare:
      "Picking the right engine matters: Roblox/Web for instant chat links, Godot/Love2D/Bevy for fast solo AI builds, Unreal for photoreal 3D, GDevelop for zero coding.",
    examples: ["Godot 4", "Unity 6", "Unreal 5", "Bevy", "Love2D", "GDevelop", "Roblox"],
  },
  {
    id: "vertical-slice",
    term: "Vertical Slice",
    aka: "How You Actually Ship",
    oneLiner: "ONE finished, super-fun 3-minute level instead of 50 half-baked ideas.",
    likeYour5:
      "Instead of making 100 raw dough balls that never get baked, make ONE complete, cheesy, delicious slice of pizza from start to finish: Title Screen → Fun Gameplay → Game Over → Play Again.",
    whyYouCare:
      "This is how you escape the 15-minute demo graveyard and actually ship a playable link on itch.io or Steam.",
    examples: ["1 Level + 1 Boss + Title Screen + Sound + Restart"],
  },
  {
    id: "juice",
    term: "Game Juice",
    aka: "Game Feel",
    oneLiner: "Tiny effects that make pressing buttons feel awesome.",
    likeYour5:
      "Hitting an enemy with zero reaction feels like clicking Excel. Add a 40ms freeze frame, white flash, sparks, tiny screen shake, and a punchy crunch sound, and suddenly chat screams 'WAIT THAT FEELS SICK!'",
    whyYouCare:
      "Juice takes 20 minutes to add and makes a simple prototype feel like a real $15 Steam indie game.",
    examples: ["Hit-stop", "Coyote time", "Screen shake", "Pitch-varied SFX"],
  },
  {
    id: "git",
    term: "Git (Save Slots)",
    aka: "Version Control",
    oneLiner: "Infinite video-game save files for your project.",
    likeYour5:
      "Before fighting a boss in an RPG, you hit Quick Save. Before asking AI to rewrite your combat system, you save in Git (`git commit`). If the AI breaks everything, you reload your save in 2 seconds.",
    whyYouCare:
      "Never lose a working game to a bad AI prompt ever again.",
    examples: ["`git commit -am 'working jump'`", "GitHub Desktop"],
  },
  {
    id: "shaders",
    term: "Shaders",
    aka: "Cel/Toon, PBR, Outlines, Retro",
    oneLiner: "Tiny GPU recipes that decide what every pixel on screen actually looks like.",
    likeYour5:
      "Imagine putting magic sunglasses on your game. One pair makes everything look like an anime comic book (Cel shading), another makes metal shine realistically (PBR), and another makes it look like a crisp 1998 PlayStation game (PS1/CRT shader).",
    whyYouCare:
      "Good shaders + lighting make simple art look like a $20 indie hit instead of cheap gray cubes.",
    examples: ["Cel / Toon Shading", "PBR", "Rim Outlines", "PS1 / CRT Filter"],
  },
  {
    id: "volumetrics-rt",
    term: "Volumetrics, Ray Tracing & Path Tracing",
    aka: "Fancy Lighting Tech",
    oneLiner: "How light travels through air and bounces off walls.",
    likeYour5:
      "Volumetrics = visible beams of sunlight through dust or fog (huge mood boost, medium FPS cost). Ray Tracing = real mirror reflections & sharp shadows. Path Tracing = full Pixar-movie light bouncing everywhere (gorgeous, but melts normal GPUs).",
    whyYouCare:
      "Start with fog + good art direction first! Only turn on heavy Ray/Path Tracing as an optional high-end PC setting.",
    examples: ["Volumetric Fog", "UE5 Lumen", "Baked Lightmaps", "Ray/Path Tracing"],
  },
  {
    id: "draw-calls",
    term: "Draw Calls & Object Pooling",
    aka: "Why Games Lag",
    oneLiner: "How you keep 500 enemies & bullets running at 60 FPS.",
    likeYour5:
      "Draw calls = trips to the kitchen. Carrying 100 plates one-by-one is slow; putting matching plates on ONE tray (batching) is 10x faster. Object Pooling = washing and reusing 50 bullet cups instead of throwing them in the trash and buying new ones every millisecond.",
    whyYouCare:
      "The #1 reason AI-coded games turn into a slideshow after 5 minutes is forgetting pooling and batching.",
    examples: ["Object Pooling", "GPU Instancing", "Shared Materials"],
  },
]

export const WTF_ENTRIES: WtfEntry[] = z.array(WtfEntrySchema).parse(rawWtfEntries)
