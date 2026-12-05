# Software requirements and status

| Requirement | Status | Evidence |
| --- | --- | --- |
| One mobile codebase for iOS and Android | Configured, launch unverified | mobile/package.json and mobile/app.json |
| Navigable home, eSIMs, detail, checkout, activity, profile, notifications, settings | Implemented in source; launch unverified | mobile/app and mobile/src/features |
| Truthful SIM state | Implemented for scaffold | SIM screen says no subscriptions are read |
| SIM discovery | Deferred | No native bridge or permission request exists |
| Backend health checks | Implemented, runtime unverified here | GET /v1/health/live and /ready |
| Waitlist, partner, contact submissions | Implemented in backend, runtime unverified here | POST routes, DTOs, services |
| PostgreSQL schema migrations | Implemented, execution unverified here | backend/src/database/migrations |
| Typed API contracts | Generated TypeScript package exists | packages/api-contracts |
| Mobile API integration | Deferred | No mobile network layer exists |
| Admin authentication | Partial | OIDC JWT guard protects status; no admin review workflow |
| iOS and Android release builds | Deferred | No EAS or store configuration |
| Offline fictional profile and settings data | Implemented in source; runtime unverified | SQLite repository and Zustand store |
| Mock checkout, notifications, payment methods, activity, and dark mode | Implemented in source; runtime unverified | mobile/src/features and mobile/src/store |
| Offline production data and drafts | Planned | No real carrier data or message drafts exist |
| Airtime purchase with provider confirmation | Planned; carrier dependent | No payment or carrier integration exists |
| SMS compose handoff | Planned | No SMS package or route exists |
| Android unified SMS inbox | Feasibility gate | Requires default SMS role, native build, permissions, and policy review |
| iOS unified carrier SMS inbox in African market | Unsupported under current published eligibility | TelephonyMessagingKit default carrier messaging is EU limited |

## Nonfunctional requirements

The backend validates incoming DTOs, rejects unknown properties, uses structured error responses, and avoids logging request bodies. Production configuration needs explicit CORS origins and an external identity provider for admin endpoints. The app must use platform specific capability checks before presenting device data. Any eventual local or synced SIM data must follow consent and minimization requirements.

For the offline and messaging requirements, see [Offline use, eSIM, airtime, and SMS](OFFLINE_MESSAGING.md). A locally queued action must not be reported as a delivered SMS or completed airtime purchase.
