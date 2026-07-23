export class AppError extends Error { constructor(public code:string, public status:number, message:string, public details?:unknown){super(message);} }
export class ValidationError extends AppError{constructor(details?:unknown){super("VALIDATION_ERROR",400,"Validation failed",details)}}
export class AuthenticationError extends AppError{constructor(message="Authentication required",code="AUTHENTICATION_REQUIRED"){super(code,401,message)}}
export class AuthorizationError extends AppError{constructor(message="Access denied"){super("ACCESS_DENIED",403,message)}}
export class NotFoundError extends AppError{constructor(message="Resource not found"){super("RESOURCE_NOT_FOUND",404,message)}}
export class ConflictError extends AppError{constructor(message="Resource conflict",code="DUPLICATE_RESOURCE"){super(code,409,message)}}
export class RateLimitError extends AppError{constructor(){super("RATE_LIMIT_EXCEEDED",429,"Too many requests")}}
export class DeviceAuthenticationError extends AppError{constructor(message="Invalid device authentication",code="INVALID_DEVICE_SIGNATURE"){super(code,401,message)}}
