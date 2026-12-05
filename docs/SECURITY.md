# Security state

## Implemented controls

The backend validates environment variables at startup. DATABASE_URL and an explicit CORS_ORIGINS list are required; a wildcard origin is rejected. CORS is for browser clients and has no effect on native mobile requests. Global request validation transforms DTOs, strips nothing silently, and rejects unknown fields. Public submission endpoints use IP based throttling and a hidden empty honeypot field. Waitlist email has a database uniqueness constraint.

Errors have a consistent JSON shape. Internal server errors do not expose exception details in HTTP responses, and the JSON logger does not log request bodies. The admin status route requires a bearer JWT verified against configured OIDC issuer, audience, and JWKS URL, followed by a role check. If these variables are missing, the route rejects authentication.

## Work before production

- Choose and configure the external identity provider; there is no login or admin review UI.
- Put database and identity secrets in a secret manager. Never store them in Expo public variables or source control.
- Require TLS and exact production CORS origins.
- Define retention, deletion, consent, backups, and incident response for email addresses and enquiry messages.
- Add abuse controls appropriate to public exposure. IP throttling and a honeypot alone are not a complete spam strategy.
- Review the device data model and permissions before collecting anything from a phone.
- Treat SMS contents and contacts as sensitive local data. Do not upload messages by default, and define consent, encryption, retention, and deletion before any inbox implementation.
- For airtime, use a provider-confirmed transaction state, duplicate prevention, and clear cancellation and support paths. Do not persist payment credentials in the mobile app.
- Arrange legal review of privacy notices and terms before a public release.

The repository's .gitignore excludes local .env files and native signing keys. A repository with no .git directory cannot be audited for committed secrets; this folder inspection found no configured production credentials.

The mobile prototype stores only fictional profiles, masked sample numbers, payment method labels, notices, and simulated transaction history in ordinary Expo SQLite. No card number, wallet PIN, SMS body, or carrier credential is collected. This local database is not configured with SQLCipher; do not repurpose it for real sensitive data without a storage and threat-model review.
