import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  message: z.string().min(10).max(2000)
});

export const projectSchema = z.object({
  title: z.string().min(2).max(120),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  summary: z.string().min(10).max(240),
  securityNotes: z.string().max(800).optional(),
  techTags: z.array(z.string().min(1).max(32)).max(12),
  category: z.enum(["WEB", "RECON", "TOOLS", "RESEARCH"]),
  demoUrl: z.string().url().optional().or(z.literal("")),
  githubUrl: z.string().url().optional().or(z.literal("")),
  isPublic: z.boolean()
});

export const writeupSchema = z.object({
  title: z.string().min(2).max(120),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  excerpt: z.string().min(10).max(240),
  content: z.string().min(20),
  category: z.enum(["Web", "API", "Auth", "Misconfig", "Recon"]),
  isPublic: z.boolean()
});
