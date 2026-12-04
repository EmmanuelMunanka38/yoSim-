import { z } from 'zod';
const schema = z.object({
 NODE_ENV: z.enum(['development','test','production']).default('development'),
 PORT: z.coerce.number().int().min(1).max(65535).default(3001),
 DATABASE_URL: z.string().min(1),
 CORS_ORIGINS: z.string().min(1).refine(value => value.split(',').every(origin => /^https?:\/\/[^/]+$/.test(origin.trim()) && origin.trim() !== '*'), 'Use explicit HTTP(S) origins'),
 OIDC_ISSUER: z.string().optional(), OIDC_AUDIENCE: z.string().optional(), OIDC_JWKS_URL: z.string().url().optional().or(z.literal('')),
 OPENAPI_ONLY: z.string().optional(),
});
export type Env = z.infer<typeof schema>;
export function validateEnv(input: Record<string, unknown>): Env { return schema.parse(input); }
