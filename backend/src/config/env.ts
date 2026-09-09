import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),

  PORT: z.coerce
    .number()
    .default(5000),

  DATABASE_URL: z
    .string()
    .min(1),

  JWT_SECRET: z
    .string()
    .min(32),

  JWT_EXPIRES_IN: z
    .string()
    .default("7d"),

  FRONTEND_URL: z
    .string()
    .url(),

  STRIPE_SECRET_KEY: z
    .string()
    .startsWith("sk_"),

  STRIPE_WEBHOOK_SECRET: z
    .string()
    .optional()
    .or(z.literal("")),

  STRIPE_CURRENCY: z
    .string()
    .default("usd"),
});

export const env = envSchema.parse(process.env);