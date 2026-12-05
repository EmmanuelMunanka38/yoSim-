# Architecture

## Repository and runtime

yoSIM has one Expo mobile client and one NestJS backend. NestJS is a modular monolith: health, waitlist, partners, contact, admin, devices, and SIM profiles are internal modules of one process. A single PostgreSQL database is the primary store. Docker Compose runs the database and backend for local development. No website, microservice, broker, or carrier integration is present.

    Expo app (iOS / Android)
             |
         future HTTPS API use
             |
    NestJS /v1 REST API
             |
         PostgreSQL

The mobile screens do not call the backend. Public form endpoints predate the mobile scope change and are retained as backend capabilities. Device and SIM capability endpoints report prototype status only. The UI reads from a Zustand store backed by a local Expo SQLite repository. All catalog data and demo scenarios are in the mobile workspace.

The prototype keeps fictional profiles and preferences on the device and never needs the backend for navigation or demo actions. Production offline data, including message drafts and real balances, is still deferred. Carrier SMS and airtime are different channels: cellular messaging may work without internet data, while any purchase must reach a provider and receive confirmation. No SMS bridge or purchase adapter exists. See [Offline use, eSIM, airtime, and SMS](OFFLINE_MESSAGING.md).

## Ownership and contracts

Nest controllers and DTOs define the API. The backend can generate OpenAPI into packages/api-contracts/openapi.json, and that package can generate TypeScript definitions. The mobile app is not importing those definitions yet because it has no API workflow. When one is added, create a typed client around generated contracts and keep network access in a mobile data layer rather than in route components.

Database changes go through TypeORM migrations. Synchronize is false. Avoid adding tables or modules for speculative features without a concrete use case. If local persistence is needed, choose it based on data sensitivity, offline behavior, and migration needs.

## Platform boundary

React Native shares UI and application logic, but device telephony capabilities are platform specific. Expo Go has no custom SIM bridge. Android capability research may lead to a local Expo native module and development build. iOS requires separate feasibility validation. The UI must describe unsupported behavior honestly on each platform. See TELEPHONY.md.
