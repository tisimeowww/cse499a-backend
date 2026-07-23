import { z } from "zod";
const schema=z.object({
 NODE_ENV:z.enum(["development","test","production"]).default("development"), APP_NAME:z.string().default("SafeChild AI"), APP_URL:z.string().url().default("http://localhost:3000"), API_VERSION:z.string().default("v1"), BUILD_VERSION:z.string().default("dev"),
 MONGODB_URI:z.string().min(1), MONGODB_DB_NAME:z.string().min(1).default("safechild_ai"), JWT_ACCESS_SECRET:z.string().min(32), JWT_ACCESS_EXPIRES_IN:z.string().default("15m"), REFRESH_TOKEN_EXPIRES_DAYS:z.coerce.number().int().positive().default(30), TOKEN_HASH_PEPPER:z.string().min(8), DEVICE_SECRET_PEPPER:z.string().min(8), FIELD_ENCRYPTION_KEY:z.string().min(16), CRON_SECRET:z.string().min(16),
 ALLOWED_ORIGINS:z.string().default("http://localhost:3000"), BCRYPT_ROUNDS:z.coerce.number().int().min(10).max(15).default(12), TELEMETRY_RETENTION_DAYS:z.coerce.number().int().nonnegative().default(90), LOCATION_RETENTION_DAYS:z.coerce.number().int().nonnegative().default(180), DEVICE_OFFLINE_AFTER_MINUTES:z.coerce.number().positive().default(5), LOW_BATTERY_THRESHOLD:z.coerce.number().min(0).max(100).default(20), SAFE_SCORE_MIN:z.coerce.number().default(80), WARNING_SCORE_MIN:z.coerce.number().default(60), ALERT_SCORE_MIN:z.coerce.number().default(30), AI_MODE:z.enum(["rule_engine","external_ai","hybrid"]).default("rule_engine"), AI_SERVICE_URL:z.string().optional(), AI_SERVICE_API_KEY:z.string().optional(), AI_REQUEST_TIMEOUT_MS:z.coerce.number().default(5000), DEV_RETURN_TOKENS:z.string().default("false"), DEV_SIMPLE_DEVICE_AUTH:z.string().default("false")
});
export type Env=z.infer<typeof schema>;
let cached:Env|undefined;
export function getEnv():Env { if(cached)return cached; const r=schema.safeParse(process.env); if(!r.success) throw new Error(`Invalid environment: ${r.error.message}`); cached=r.data; return cached; }
export const bool=(v:string|undefined)=>v==="true";
