import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  PORT: z
    .string()
    .default("3000")
    .transform((val: string) => parseInt(val, 10)),
  ANTHROPIC_API_KEY: z.string().min(1, "Anthropic API key is required"),
  ALLOWED_ORIGINS: z
    .string()
    .optional()
    .default("")
    .transform((val: string) => val.split(",").filter(Boolean)),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("Invalid environment variables:", parsedEnv.error.format());
  process.exit(1);
}

export const config = {
  port: parsedEnv.data.PORT,
  anthropicApiKey: parsedEnv.data.ANTHROPIC_API_KEY,
  allowedOrigins: parsedEnv.data.ALLOWED_ORIGINS,
};
