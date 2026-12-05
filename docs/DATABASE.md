# Database

## Connection and migration

PostgreSQL 17 is the local Compose database. DATABASE_URL supplies the connection string. TypeORM's DataSource lists the waitlist, partnership, and contact entities plus the InitialSchema1764900000000 migration. Schema synchronization and SQL logging are disabled. After the database is healthy, run pnpm db:migrate. To reverse the latest migration in a disposable environment, run pnpm --filter @yosim/backend db:revert; the initial down migration drops all its tables.

The initial migration creates pgcrypto for UUID generation. It creates seven tables:

| Table | Current role |
| --- | --- |
| users | Future external identity subject and role |
| devices | Future user device record with platform and optional label |
| sim_profiles | Future display name and color associated with a device |
| waitlist_entries | Unique normalized email and creation time |
| partnership_applications | Organization, contact, email, message, creation time |
| contact_messages | Name, email, message, creation time |
| audit_logs | Action, optional actor and resource reference, creation time |

Devices and SIM profiles have foreign keys and indexes for ownership lookups. Public submission services write audit rows in the same transaction as their data row. The migration creates indexes on the submission and audit creation times. There are no SMS bodies, call recordings, IMSI values, SIM authentication keys, or carrier credentials in this schema.

The users, devices, and sim_profiles tables are not backed by active user flows. They should not be interpreted as evidence that account sync or SIM discovery exists. Review retention and deletion needs before storing additional personal data.

The mobile prototype has its own Expo SQLite file, yosim-demo.db. It stores separate JSON documents for fictional profiles, notifications, payment method labels, transactions, activity, preferences, and the selected scenario. This is demo storage, not a production schema for sensitive information. Offline drafts and any permitted real message history would need a reviewed device-local store and migration strategy unless a specific, consented synchronization requirement is approved. The backend schema has no airtime orders or SMS tables. A real purchase record must never be marked complete solely from a local queue.
