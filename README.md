# SafeChild AI Backend

Production-structured university prototype for **AI-Enhanced Screenless Smart Child Safety Wearable for Bangladesh Using Multimodal Sensor Fusion and Real-Time Safety Status Prediction**.

## Architecture

Next.js App Router route handlers → Zod validation → guardian/device authentication → service layer → official MongoDB driver → consistent JSON responses. The wearable uses HMAC request signing; guardians use JWT access tokens plus rotating opaque refresh tokens.

## Included

- Guardian registration, login, refresh rotation, logout and profile retrieval
- Child creation/read/update/archive with ownership checks
- Admin device provisioning
- HMAC and development-only device authentication
- Telemetry validation, persistence, normalized location storage and deterministic safety assessment
- Emergency alert generation and alert lifecycle actions
- Dashboard, telemetry/location/safety retrieval and admin list APIs
- AES-256-GCM utilities for sensitive child fields
- MongoDB indexes, seed data, OpenAPI JSON, status/docs pages and unit tests
- Security headers, CORS preflight, structured errors and request IDs

The catch-all API route provides a compact prototype implementation while retaining reusable modules for security, validation, MongoDB, safety and telemetry. Routes not yet carrying domain-specific behavior return a truthful 404 rather than fake success.

## Setup

```bash
cp .env.example .env.local
npm install
npm run db:indexes
npm run db:seed
npm run dev
```

Generate a 32-byte field key with `openssl rand -base64 32`. Use MongoDB Atlas replica-set support for transactions in a production extension.

## Authentication

Guardian: `Authorization: Bearer <accessToken>`.

Device HMAC headers: `X-Device-ID`, `X-Device-Key`, `X-Timestamp`, `X-Nonce`, and `X-Signature`. Signature payload is:

```text
METHOD
PATH
UNIX_TIMESTAMP
NONCE
SHA256_BODY
```

Development mode may use `Authorization: DeviceKey DEVICE_ID:DEVICE_SECRET` only when `DEV_SIMPLE_DEVICE_AUTH=true` and not in production.

## Core curl examples

```bash
curl -X POST http://localhost:3000/api/v1/auth/register -H 'Content-Type: application/json' -d '{"fullName":"Guardian Name","email":"guardian@example.com","phone":"01712345678","password":"StrongPass!1","confirmPassword":"StrongPass!1"}'

curl -X POST http://localhost:3000/api/v1/auth/login -H 'Content-Type: application/json' -d '{"email":"guardian@example.com","password":"StrongPass!1","deviceName":"Samsung S24 Ultra"}'

curl -X POST http://localhost:3000/api/v1/children -H 'Authorization: Bearer ACCESS_TOKEN' -H 'Content-Type: application/json' -d '{"fullName":"Rafi Khan"}'

curl http://localhost:3000/api/v1/dashboard -H 'Authorization: Bearer ACCESS_TOKEN'
```

Telemetry development example:

```bash
curl -X POST http://localhost:3000/api/v1/device/telemetry  -H 'Authorization: DeviceKey SC-DEMO001:DemoDeviceSecret!123'  -H 'Content-Type: application/json'  -d '{"sequenceNumber":1,"recordedAt":"2026-07-23T12:10:00.000Z","heartRate":88,"temperature":36.8,"battery":{"percentage":74,"charging":false},"location":{"latitude":23.8103,"longitude":90.4125}}'
```

## Data and privacy

Child identity, precise location, health measurements, school data and guardian contacts are sensitive. The backend enforces ownership checks on implemented child routes, never returns credential hashes, and includes AES-GCM field encryption helpers. This prototype does **not** claim regulatory or medical compliance. Safety measurements are monitoring signals, not medical diagnoses.

## Serverless notes

The MongoDB client promise is cached and reused. No local persistence, websocket dependency or permanent worker is required. In-memory rate limiting is intentionally not presented as production-grade; connect a distributed provider before production use.

## Testing and build

```bash
npm run typecheck
npm test
npm run build
```

## Current limitations

This is a substantial, runnable academic backend core, not a certified child-safety or medical product. Push/SMS/email providers, advanced route anomaly AI, every low-priority CRUD variant, distributed rate limiting and production operations need further integration and security review before real-world deployment.
