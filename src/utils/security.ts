import { createHash, createHmac, randomBytes, timingSafeEqual, createCipheriv, createDecipheriv } from "node:crypto"; import bcrypt from "bcryptjs"; import { getEnv } from "@/src/config/env";
export const hashPassword=(v:string)=>bcrypt.hash(v,getEnv().BCRYPT_ROUNDS); export const verifyPassword=(v:string,h:string)=>bcrypt.compare(v,h);
export const opaqueToken=()=>randomBytes(48).toString("base64url"); export const hashToken=(v:string)=>createHash("sha256").update(v+getEnv().TOKEN_HASH_PEPPER).digest("hex");
export const hashDeviceSecret=(v:string)=>createHash("sha256").update(v+getEnv().DEVICE_SECRET_PEPPER).digest("hex");
export const sha256=(v:string)=>createHash("sha256").update(v).digest("hex"); export const hmac=(key:string,payload:string)=>createHmac("sha256",key).update(payload).digest("hex");
export function safeEqual(a:string,b:string){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y)}
export type EncryptedField={ciphertext:string;iv:string;authTag:string;version:number};
function key(){const raw=getEnv().FIELD_ENCRYPTION_KEY; const b=Buffer.from(raw,"base64"); return b.length===32?b:createHash("sha256").update(raw).digest();}
export function encryptField(value:string):EncryptedField{const iv=randomBytes(12),c=createCipheriv("aes-256-gcm",key(),iv);const out=Buffer.concat([c.update(value,"utf8"),c.final()]);return{ciphertext:out.toString("base64"),iv:iv.toString("base64"),authTag:c.getAuthTag().toString("base64"),version:1};}
export function decryptField(v:EncryptedField){const d=createDecipheriv("aes-256-gcm",key(),Buffer.from(v.iv,"base64"));d.setAuthTag(Buffer.from(v.authTag,"base64"));return Buffer.concat([d.update(Buffer.from(v.ciphertext,"base64")),d.final()]).toString("utf8")}
