# yoSIM implementation backlog

## Completed foundation

- [x] Replace native Android and website workspaces with one Expo mobile workspace.
- [x] Add mobile routes for home, onboarding, SIMs, and settings with explicit prototype states.
- [x] Retain one NestJS backend, PostgreSQL migrations, OpenAPI generation, and public submission APIs.
- [x] Replace Android and website CI jobs with a mobile TypeScript and Expo dependency check.
- [x] Update repository docs to the mobile first, iOS and Android scope.
- [x] Build interactive mock mobile screens for eSIMs, checkout, activity, notifications, profile, payments, and settings.
- [x] Add fictional scenarios, local SQLite persistence, and Zustand actions.
- [x] Add supplied network logo copies to mobile assets; use text for TTCL until an asset is provided.

## P0 — Critical

- [ ] Install packages with npm registry access, generate and commit pnpm-lock.yaml, then restore frozen CI and Docker installs.
- [ ] Run mobile type checking, Expo dependency validation, and launch on both iOS and Android.
- [ ] Run mobile lint and Jest tests after dependencies install; fix any SDK-specific issues revealed by actual execution.
- [ ] Verify backend tests, migrations, health checks, and Docker Compose on a clean machine.
- [ ] Validate Android and iOS telephony capabilities independently; document device, OS, permission, and Expo build constraints before implementing SIM access.
- [ ] Confirm MVP user journeys and privacy requirements for mobile onboarding, SIM organization, and account data.
- [ ] Validate offline operation separately for no internet data and no carrier signal; define truthful service states.
- [ ] Check Android default SMS app eligibility, Google Play policy, and physical-device behavior before requesting SMS permissions.
- [ ] Check iOS carrier messaging availability for target countries and document the system Messages handoff.
- [ ] Identify carriers and transaction channels for airtime; require provider confirmation before showing a successful purchase.

## P1 — Important

- [ ] Build real mobile onboarding and settings behavior after requirements are agreed.
- [ ] Add a typed mobile API client generated from OpenAPI when the first mobile API flow is implemented.
- [ ] Select an external identity provider and implement authenticated account flows before syncing device data.
- [ ] Define retention, deletion, consent, and abuse controls for public submissions and future account data.
- [ ] Add endpoint and migration integration tests against PostgreSQL.
- [ ] Design secure production local persistence for permitted data and drafts with migrations, retention, and deletion rules.
- [ ] Add a system SMS compose handoff on supported devices when the prototype becomes a real product flow.
- [ ] Define and test pending, failed, confirmed, cancelled, and duplicate airtime order states.

## P2 — Future

- [ ] Investigate carrier partnerships and any supported communication capabilities.
- [ ] Build an Android unified SMS inbox only if default handler, privacy, policy, and native-build requirements are met.
- [ ] Add further communication features only after platform and network validation.
