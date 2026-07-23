import { MongoClient, type Collection, type Document } from "mongodb"; import { getEnv } from "@/src/config/env";
declare global { var __safeChildMongoPromise: Promise<MongoClient>|undefined; }
function create(){ const e=getEnv(); return new MongoClient(e.MONGODB_URI,{maxPoolSize:10,minPoolSize:0,maxIdleTimeMS:30000,serverSelectionTimeoutMS:5000,retryWrites:true,appName:"SafeChildAI"}).connect(); }
export function getClientPromise(){ return global.__safeChildMongoPromise ??= create(); }
export async function getDatabase(){ const e=getEnv(); return (await getClientPromise()).db(e.MONGODB_DB_NAME); }
export async function getCollection<T extends Document>(name:string):Promise<Collection<T>>{ return (await getDatabase()).collection<T>(name); }
export async function pingDatabase(){ try{ await (await getDatabase()).command({ping:1}); return true;}catch{return false;} }
