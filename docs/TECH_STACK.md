# Technology stack

| Layer | Current choice | Notes |
| --- | --- | --- |
| Mobile | Expo SDK 56, React Native 0.85.3, React 19.2.3 | One TypeScript codebase for iOS and Android; Expo Router for navigation |
| Mobile UI and state | NativeWind 4, Zustand 5, Expo SQLite 56 | Local demo persistence and mock repositories |
| Mobile language | TypeScript 6.0 | Strict mode; package installation pending |
| Backend | NestJS 11, TypeScript 5.9 | One application, REST under /v1 |
| Data | PostgreSQL 17, TypeORM 0.3 | Explicit migration; schema synchronization disabled |
| Contracts | OpenAPI and openapi-typescript 7 | Existing generated definitions, not yet consumed by mobile |
| Infrastructure | Docker Compose, Node.js 22, pnpm 10.20 | Local development and CI |

Mobile versions follow the [Expo SDK 56 release template](https://github.com/expo/expo/blob/sdk-56/templates/expo-template-default/package.json), [NativeWind installation guide](https://www.nativewind.dev/docs/getting-started/installation), and [Expo SQLite reference](https://docs.expo.dev/versions/v56.0.0/sdk/sqlite/). The backend versions are declared in backend/package.json. A new lockfile could not be generated because the npm registry was unreachable in this environment; dependency resolution and compatibility still need verification. No Kotlin, Jetpack Compose, or Next.js project remains.
