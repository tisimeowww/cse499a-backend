import { SignJWT,jwtVerify } from "jose"; import { getEnv } from "@/src/config/env";
export type AccessClaims={sub:string;email:string;role:string;sessionId:string;tokenType:"access"};
const secret=()=>new TextEncoder().encode(getEnv().JWT_ACCESS_SECRET);
export async function signAccessToken(c:AccessClaims){return new SignJWT({...c}).setProtectedHeader({alg:"HS256"}).setIssuedAt().setExpirationTime(getEnv().JWT_ACCESS_EXPIRES_IN).sign(secret())}
export async function verifyAccessToken(t:string){const {payload}=await jwtVerify(t,secret());if(payload.tokenType!=="access")throw new Error("Invalid token type");return payload as unknown as AccessClaims}
