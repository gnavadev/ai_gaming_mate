import { z } from "zod"

export const ResourceCategorySchema = z.enum([
  "harness",
  "mcp",
  "skills",
  "engine",
  "art",
  "audio",
  "multiplayer",
  "learning",
])
export type ResourceCategory = z.infer<typeof ResourceCategorySchema>

export const TrustTierSchema = z.enum(["official", "industry", "community"])
export type TrustTier = z.infer<typeof TrustTierSchema>

export const DimensionSchema = z.enum(["2d", "2.5d", "3d", "any"])
export type Dimension = z.infer<typeof DimensionSchema>

export const EngineTagSchema = z.enum([
  "godot",
  "unity",
  "unreal",
  "roblox",
  "web",
  "bevy",
  "love2d",
  "gdevelop",
  "any",
])
export type EngineTag = z.infer<typeof EngineTagSchema>

export const PricingSchema = z.enum(["free-oss", "free", "freemium", "paid"])
export type Pricing = z.infer<typeof PricingSchema>

export const AiClientSchema = z.enum([
  "cursor",
  "claude-code",
  "codex",
  "opencode",
  "windsurf",
  "antigravity",
  "vscode",
])
export type AiClient = z.infer<typeof AiClientSchema>

export const InstallConfigSchema = z.object({
  kind: z.enum(["mcp-stdio", "mcp-remote", "mcp-builtin", "cli-skill", "software"]),
  prerequisites: z.array(z.string()),
  serverName: z.string().optional(),
  claudeCodeCmd: z.string().optional(),
  codexCmd: z.string().optional(),
  cliCmd: z.string().optional(),
  mcpJsonEntry: z.record(z.unknown()).optional(),
  setupSteps: z.array(z.string()),
})
export type InstallConfig = z.infer<typeof InstallConfigSchema>

export const ResourceSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: ResourceCategorySchema,
  tier: TrustTierSchema,
  tierLabel: z.string(),
  summary: z.string(),
  url: z.string().url(),
  docsUrl: z.string().url().optional(),
  pricing: PricingSchema,
  pricingLabel: z.string(),
  dimensions: z.array(DimensionSchema),
  engines: z.array(EngineTagSchema),
  tags: z.array(z.string()),
  featured: z.boolean().optional(),
  install: InstallConfigSchema.optional(),
})
export type Resource = z.infer<typeof ResourceSchema>

export const PromptItemSchema = z.object({
  label: z.string(),
  tag: z.string(),
  prompt: z.string(),
})
export type PromptItem = z.infer<typeof PromptItemSchema>

export const ShaderCardSchema = z.object({
  name: z.string(),
  fpsCost: z.enum(["Low FPS Cost", "Medium FPS Cost", "Heavy FPS Cost"]),
  looksLike: z.string(),
  bestFor: z.string(),
  prompt: z.string(),
})
export type ShaderCard = z.infer<typeof ShaderCardSchema>

export const GameStepSchema = z.object({
  slug: z.string(),
  order: z.number(),
  title: z.string(),
  shortTitle: z.string(),
  tagline: z.string(),
  icon: z.enum([
    "lightbulb",
    "gamepad",
    "map",
    "palette",
    "volume",
    "layout",
    "sparkles",
    "users",
    "rocket",
  ]),
  masterPrompt: PromptItemSchema,
  extraPrompts: z.array(PromptItemSchema),
  quickChecklist: z.array(z.string()),
  recommendedResourceIds: z.array(z.string()),
})
export type GameStep = z.infer<typeof GameStepSchema>

export const ProblemIconSchema = z.enum([
  "palette",
  "gauge",
  "person",
  "flame",
  "box",
  "camera",
  "bot",
  "bug",
  "sparkles",
  "layout",
  "volume",
  "save",
  "users",
  "package",
])
export type ProblemIcon = z.infer<typeof ProblemIconSchema>

export const ProblemGuideSchema = z.object({
  slug: z.string(),
  title: z.string(),
  shortTitle: z.string(),
  tagline: z.string(),
  icon: ProblemIconSchema,
  masterPrompt: PromptItemSchema,
  extraPrompts: z.array(PromptItemSchema),
  quickChecklist: z.array(z.string()),
  shaderGuide: z.array(ShaderCardSchema).optional(),
  recommendedResourceIds: z.array(z.string()),
})
export type ProblemGuide = z.infer<typeof ProblemGuideSchema>

export const StarterTemplateSchema = z.object({
  id: z.string(),
  name: z.string(),
  engine: EngineTagSchema,
  filename: z.string(),
  targetPath: z.string(),
  description: z.string(),
  content: z.string(),
})
export type StarterTemplate = z.infer<typeof StarterTemplateSchema>

export const WtfEntrySchema = z.object({
  id: z.string(),
  term: z.string(),
  aka: z.string(),
  oneLiner: z.string(),
  likeYour5: z.string(),
  whyYouCare: z.string(),
  examples: z.array(z.string()),
})
export type WtfEntry = z.infer<typeof WtfEntrySchema>
