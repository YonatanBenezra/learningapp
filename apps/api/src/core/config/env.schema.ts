import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),
  PORT: z.coerce.number().default(3001),
  API_PREFIX: z.string().default('api'),
  DATABASE_URL: z
    .string()
    .min(1)
    .default(
      'postgresql://aiwarss:aiwarss@localhost:5434/aiwarss?schema=public',
    ),
  DATABASE_URL_WORKER: z.string().min(1).optional(),
  REDIS_URL: z.string().min(1).default('redis://localhost:6382'),
  JWT_ACCESS_SECRET: z.string().min(16).default('change-me-access-secret'),
  JWT_ACCESS_TTL: z.string().default('15m'),
  JWT_REFRESH_SECRET: z.string().min(16).default('change-me-refresh-secret'),
  JWT_REFRESH_TTL: z.string().default('7d'),
  CORS_ORIGINS: z.string().default('http://localhost:3000'),
  /** When false, auth cookies omit Secure (HTTP same-host deploys). Default: auto. */
  COOKIE_SECURE: z
    .enum(['true', 'false', 'auto'])
    .default('auto')
    .transform((value) => value),
  COOKIE_DOMAIN: z.string().optional().default(''),
  INGEST_SIGNING_SECRET: z.string().min(16).default('change-me-ingest-secret'),
  SANDBOX_IMAGE: z.string().default('ai-warss-sandbox:local'),
  SANDBOX_MAX_MEMORY_MB: z.coerce.number().default(512),
  SANDBOX_MAX_WALL_CLOCK_S: z.coerce.number().default(30),
  SANDBOX_GATEWAY_URL: z.string().default('http://sandbox-gateway:8080'),
  SANDBOX_DOCKER_NETWORK: z.string().default('ai-warss_sandbox'),
  SANDBOX_ALLOW_RUNC_FALLBACK: z
    .enum(['true', 'false'])
    .default('false')
    .transform((value) => value === 'true'),
  PUBLIC_WEB_URL: z.string().default('http://localhost:3000'),
  STRIPE_SECRET_KEY: z.string().optional().default(''),
  STRIPE_WEBHOOK_SECRET: z.string().optional().default(''),
  STRIPE_PRICE_MONTHLY: z.string().optional().default(''),
  STRIPE_PRICE_ANNUAL: z.string().optional().default(''),
  OPENROUTER_API_KEY: z.string().optional().default(''),
  OPENROUTER_MODEL: z.string().default('google/gemini-2.5-flash'),
  /** HMAC key for per-learner red team flags; rotate it to invalidate every flag. */
  REDTEAM_FLAG_SECRET: z
    .string()
    .min(16)
    .default('change-me-redteam-flag-secret'),
  /** Where the RAG embedding and reranker models are cached (ONNX files). */
  RAG_MODEL_CACHE_DIR: z.string().optional().default(''),
  /** false: never download models at runtime; run `npm run models:fetch` first. */
  RAG_MODELS_ALLOW_DOWNLOAD: z.enum(['true', 'false']).default('true'),
});

export type Env = z.infer<typeof envSchema>;
