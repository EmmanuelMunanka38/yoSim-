# yoSIM — Your SIM, Your Style

yoSIM is a mobile communication management concept for Africa. This repository is the **project foundation**, not a finished product. One React Native application built with Expo targets iOS and Android. One NestJS application owns the REST API and PostgreSQL database. There is no marketing website or native Kotlin application in this repository.

The mobile app is an interactive **offline demo**. It has Home, eSIM management and detail, a five-step simulated add flow, activity, notifications, payment methods, profile, and settings. Activity includes mock incoming, outgoing, missed, and ongoing calls; local sample message chats; and individual transaction details. Replies stay on the device and are never sent as SMS. Fictional profiles, preferences, notifications, chats, and transactions are stored locally with Expo SQLite. The UI uses black, white, and gray with the supplied network logos. The backend already has health checks and public submission endpoints retained from the earlier setup; the mobile app does not call them.

The next product goal is offline access to permitted local information after an eSIM is active, with airtime and SMS flows where a carrier and the operating system support them. Offline app access does not mean a purchase can complete without a reachable provider or that SMS works without cellular service. Android SMS inbox management would require a full default SMS app and native development build. In the primary African market, iOS should hand off SMS composition to the system app and cannot currently promise a unified device inbox. The capability plan is in [Offline use, eSIM, airtime, and SMS](docs/OFFLINE_MESSAGING.md).

## Repository map

| Path | Purpose |
| --- | --- |
| mobile/ | Expo Router app, feature screens, NativeWind UI, Zustand state, SQLite mock repository, supplied network logos |
| backend/ | Single NestJS process, validation, health, public submissions, admin status |
| packages/api-contracts/ | Generated TypeScript definitions from backend OpenAPI |
| infrastructure/docker/ | Backend container build |
| docker-compose.yml | Local PostgreSQL and backend services |
| docs/ | Product, architecture, platform limits, security, data, API, and delivery notes |

The backend is a modular monolith. It has one application and one primary PostgreSQL database; modules share a process and are not separate services. Users, devices, and SIM profile tables exist for future work, but there is no account or SIM sync flow yet.

## Requirements

- Node.js 22 or newer and pnpm 10.20.0 through Corepack.
- Docker with Compose for PostgreSQL and optional containerized backend.
- Expo Go and a device, or an Android emulator / iOS Simulator. iOS Simulator requires macOS and Xcode. Native builds require their respective platform toolchains.
- Network access to the npm registry for the first install. A pnpm lockfile is committed for reproducible dependency resolution.

Expo SDK 56, React Native 0.85.3, and React 19.2.3 are aligned with the [Expo SDK 56 reference](https://docs.expo.dev/versions/v56.0.0/) and [SDK 56 template](https://github.com/expo/expo/blob/sdk-56/templates/expo-template-default/package.json). The app uses Expo Router for routes.

## Local setup

From the repository root:

    corepack enable
    pnpm install
    cp .env.example .env
    docker compose up -d db
    pnpm db:migrate
    pnpm dev:api

In another terminal:

    pnpm dev:mobile

Open the QR code with Expo Go, or run pnpm mobile:android or pnpm mobile:ios for a configured emulator or simulator. These commands start the Expo development server; they do not create store release builds. The mobile app has no native Android or iOS source directories. Expo can generate them later if a validated native integration requires a development build.

The backend listens at http://localhost:3001/v1. Swagger is at http://localhost:3001/v1/docs. The readiness check is http://localhost:3001/v1/health/ready. To start the backend in Docker instead, run docker compose up --build after setting a suitable POSTGRES_PASSWORD for your environment.

## Commands

| Command | Action |
| --- | --- |
| pnpm dev:mobile | Start Expo |
| pnpm mobile:android / pnpm mobile:ios | Start Expo and open the configured emulator or simulator |
| pnpm --filter @yosim/mobile typecheck | Check mobile TypeScript |
| pnpm --filter @yosim/mobile lint | Lint mobile source and routes |
| pnpm --filter @yosim/mobile test | Run mobile Jest and React Native Testing Library tests |
| pnpm --filter @yosim/mobile exec expo install --check | Check Expo dependency compatibility |
| pnpm dev:api | Start the backend with watch mode |
| pnpm db:migrate | Apply PostgreSQL migrations |
| pnpm contracts:generate | Refresh OpenAPI and generated TypeScript contracts |
| pnpm --filter @yosim/backend lint | Lint backend code |
| pnpm --filter @yosim/backend test | Run backend unit tests |
| pnpm --filter @yosim/backend typecheck | Check backend TypeScript |

## Environment and network boundaries

The root .env.example documents backend variables. DATABASE_URL points to PostgreSQL. PORT defaults to 3001. CORS_ORIGINS is a comma separated list of allowed **browser** origins; it does not govern native app requests. The default http://localhost:8081 is for local development tooling, not a public production setting. OIDC_ISSUER, OIDC_AUDIENCE, and OIDC_JWKS_URL are needed before the guarded admin status endpoint can authenticate. Do not put server secrets in Expo public environment variables or commit .env.

When API integration is added to mobile, choose a reachable API URL for each development environment: localhost for an iOS Simulator, 10.0.2.2 for an Android emulator, and the computer's LAN address for a physical device. The app does not yet include an API URL or API calls.

## Current implementation and limits

- Public POST /v1/waitlist, POST /v1/partners, and POST /v1/contact endpoints validate and store submissions. No mobile forms use them yet.
- The database schema is migration based; TypeORM schema synchronization is disabled.
- /v1/devices/capabilities and /v1/sim-profiles/capabilities return prototype status. They do not access phones.
- The prototype does not perform live SIM discovery, call routing, SMS handling, airtime purchase, login, or account sync. All profile and checkout actions change local demo data only.
- Expo Go does not provide an ordinary cross platform SIM subscription API. Any Android specific subscription reading would need feasibility work and likely a custom native module/development build. iOS capability must be assessed separately. Never infer that an inactive SIM can receive calls or SMS.

## Tests and delivery

The backend has unit tests for environment validation and waitlist handling. Mobile Jest and React Native Testing Library tests cover mock scenarios, store actions, activity navigation, demo chats, and key screens. Mobile type checking, lint, all 17 Jest tests, and iOS and Android Expo bundle exports passed locally for this branch. GitHub Actions workflows are removed for now and can be restored when the team is ready for shared CI. Device launch and keyboard interaction, database migration, and Docker Compose startup remain unverified in this environment.

For details, read [Architecture](docs/ARCHITECTURE.md), [Mobile](docs/MOBILE.md), [Offline use and messaging](docs/OFFLINE_MESSAGING.md), [Telephony](docs/TELEPHONY.md), and [TODO](TODO.md).
