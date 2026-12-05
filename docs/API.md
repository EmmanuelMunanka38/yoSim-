# Backend API

## Location and contract

The NestJS app serves version 1 under /v1. Swagger UI is /v1/docs. Run pnpm contracts:generate to regenerate packages/api-contracts/openapi.json from Nest metadata and then packages/api-contracts/src/generated.ts from that specification. Generation is code only; it does not require a running database. The mobile app does not use this contract yet.

## Implemented routes

| Method and path | Request | Current result |
| --- | --- | --- |
| GET /v1/health/live | None | Process liveness status |
| GET /v1/health/ready | None | Queries PostgreSQL with SELECT 1; unavailable if the connection fails |
| POST /v1/waitlist | email | UUID and registered status; email normalized to lowercase |
| POST /v1/partners | organization, contactName, email, message | UUID and received status |
| POST /v1/contact | name, email, message | UUID and received status |
| GET /v1/admin/status | OIDC bearer token with admin role | Available status |
| GET /v1/devices/capabilities | None | Prototype status; no device integration |
| GET /v1/sim-profiles/capabilities | None | Prototype status; no SIM integration |

The three POST routes accept a hidden website field only when empty as a basic honeypot; they do not require it. Validation uses class-validator and rejects undeclared fields. Public form routes are limited to five requests per minute per client in addition to the global limit. The waitlist has a unique normalized email constraint and returns a conflict when the address is already registered. Partnership and contact submissions are stored as new rows; neither route triggers email delivery.

Errors use a JSON body with statusCode, error, message, path, and timestamp. The exception filter hides internal 500 details. A successful route response is not proof of downstream delivery or review.

## Example requests

    curl http://localhost:3001/v1/health/live
    curl -X POST http://localhost:3001/v1/waitlist -H 'Content-Type: application/json' -d '{"email":"person@example.com"}'

The DTO field limits and generated OpenAPI specification are the source of truth for precise request shapes. Add response DTOs before treating generated types as a complete client contract.

There are no airtime purchase or SMS endpoints. Offline message drafts and carrier SMS delivery are not backend features in this foundation. Any future airtime endpoint must distinguish a submitted request from a provider-confirmed purchase and handle duplicate requests safely. See [Offline use, eSIM, airtime, and SMS](OFFLINE_MESSAGING.md).
