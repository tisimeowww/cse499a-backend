import{successResponse}from"@/src/utils/api-response";export function GET(){return successResponse({status:"alive",timestamp:new Date().toISOString()})}
