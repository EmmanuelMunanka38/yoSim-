# Mobile application

## What exists

The mobile/ workspace is a TypeScript React Native app using Expo SDK 56 and Expo Router. The app directory contains a root stack, four bottom tabs, and feature routes. Screens live in src/features. NativeWind handles layout, shared components live in src/components, and brand palettes live in src/theme. The four tabs are Home, eSIMs, Activity, and Profile.

The prototype includes local eSIM profile management, a five-step simulated checkout, notifications, payment method labels, activity records, and preferences. The interface uses a restrained black, white, and gray palette; supplied network logos retain their own colors. The Home screen is an interim layout for a later design pass. The "New to eSIM?" sparkle link has been removed.

The Activity tab has 12 sample calls across incoming, outgoing, missed, and sample ongoing states, with a direction filter and individual detail pages. It also has 8 sample conversations and 10 sample transactions. Chats use a full-height scrolling message list and a fixed composer at the bottom of the safe area. iOS uses keyboard avoidance; Android uses resize mode. Opening a thread marks it read; entering a reply adds a local demo bubble and never sends an SMS. Transactions open individual detail pages from Activity and Profile. Existing SQLite demo data is enriched with the new samples without deleting local chat replies. All phone numbers are masked sample values, and no call log or SMS permission is requested.

Zustand holds the current UI state. src/data/sqliteRepository.ts persists profiles, notifications, payment methods, transactions, activity, scenario, and preferences as separate JSON documents in an Expo SQLite table. It upgrades the earlier flat sample activity rows on read. The initial data is explicitly fictional, and a developer-only scenario selector in Settings can reset it. No authentication, API client, real carrier subscription, or device telephony code exists.

The demo's local data and navigation work without a backend. A future production offline design still needs secure local storage, migrations, data retention, and explicit stale or pending states for real balances and purchases. SMS access and airtime transactions remain separate platform and carrier integrations; the app must not present demo data as a live carrier result. See [Offline use, eSIM, airtime, and SMS](OFFLINE_MESSAGING.md).

## Running it

Install dependencies at the repository root with pnpm install, then run pnpm dev:mobile. Use Expo Go with a compatible SDK 56 build, or a configured simulator. pnpm mobile:android and pnpm mobile:ios start Expo and attempt to open the corresponding emulator or simulator. Both platforms use the same JavaScript source. The platform specific app identifiers are in mobile/app.json; verify ownership and final identifiers before publishing.

The application is an interactive prototype in source. TypeScript, lint, 17 Jest tests, and iOS and Android Expo bundle exports pass locally. A successful device launch and keyboard interaction on a physical device or simulator have not been verified in this environment. A future development build will be required for any custom native telephony bridge; [Expo's development build guidance](https://docs.expo.dev/develop/development-builds/faq/) explains why Expo Go cannot load arbitrary native code.

## File boundaries

- app/: route names, stack titles, route entry points.
- src/features/: screen behavior by user feature.
- src/components/: reusable mobile UI.
- src/theme/: visual tokens shared across screens.
- src/domain/: typed data and future telephony contracts.
- src/data/: fictional catalog, scenarios, and SQLite repository.
- src/store/: Zustand actions that update every screen and persist local changes.
- assets/logos/networks/: copies of the user-supplied network images; TTCL uses a text placeholder.

Keep platform permissions and native code out of the app until a tested use case exists. If a platform specific implementation becomes necessary, isolate it behind a typed interface, return an explicit unsupported state where appropriate, and test on physical devices. Do not insert mock subscription rows into production screens.
