# Deployment and operations

## Local services

docker-compose.yml defines PostgreSQL and a backend container. The backend waits for the database health check, runs TypeORM migrations, and then starts the compiled NestJS application. Its container image is defined in infrastructure/docker/backend.Dockerfile. The mobile app runs separately through Expo.

    cp .env.example .env
    docker compose up --build

Alternatively, start only the database with docker compose up -d db, run pnpm db:migrate, and start the API with pnpm dev:api. Check /v1/health/ready before relying on API behavior.

## Production approach

Use managed PostgreSQL, backups, a secret manager, TLS termination, monitoring, and a controlled migration step before starting the API. Set NODE_ENV=production, DATABASE_URL, PORT, and exact CORS_ORIGINS for any browser based tooling. Configure OIDC settings before exposing protected admin operations. Do not use the local development database password in deployment.

Mobile release builds are a separate workflow. The repository has no EAS configuration, signing credentials, store metadata, or automatic release pipeline. Verify bundle identifiers, privacy disclosures, device behavior, and platform permissions before generating store builds. A custom native telephony module would require a development build and then production native builds; Expo Go is only suitable for the current JavaScript scaffold.

Because the npm registry was unavailable during this update, pnpm-lock.yaml was removed with the old web workspace entries. Docker and CI temporarily install without a frozen lockfile. Generate and commit a new lockfile, then restore frozen installs before treating builds as reproducible.
