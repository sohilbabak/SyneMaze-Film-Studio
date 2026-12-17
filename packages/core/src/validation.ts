import { z } from "zod";

export const projectInputSchema = z.object({
  title: z.string().trim().min(2).max(120),
  type: z.enum(["film", "short_drama", "branded_content", "social_video"]),
  idea: z.string().trim().min(10).max(500),
  brief: z.string().trim().max(50_000).default(""),
  audience: z.string().trim().min(2).max(200),
  language: z.enum(["en", "tr"]),
  visualStyle: z.string().trim().min(2).max(300),
  durationSeconds: z.number().int().min(5).max(7200),
  aspectRatio: z.enum(["16:9", "9:16", "1:1"]),
  frameRate: z.union([z.literal(24), z.literal(25), z.literal(30)]),
  contentRating: z.enum(["family", "general", "mature"]),
  rightsConfirmed: z.literal(true),
});

export const generationRequestSchema = z.object({
  projectId: z.string().min(8), shotId: z.string().min(8), kind: z.enum(["image", "video", "speech"]),
  prompt: z.string().trim().min(4).max(4_000), providerId: z.string().min(2), idempotencyKey: z.string().length(64),
});
