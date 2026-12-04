import { MigrationInterface, QueryRunner } from 'typeorm';
export class InitialSchema1764900000000 implements MigrationInterface {
 name = 'InitialSchema1764900000000';
 async up(q: QueryRunner): Promise<void> {
  await q.query(`CREATE EXTENSION IF NOT EXISTS pgcrypto`);
  await q.query(`CREATE TABLE users (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), external_subject varchar(255) UNIQUE NOT NULL, role varchar(24) NOT NULL DEFAULT 'user', created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now())`);
  await q.query(`CREATE TABLE devices (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE, platform varchar(24) NOT NULL, label varchar(120), created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now())`);
  await q.query(`CREATE INDEX ix_devices_user ON devices(user_id)`);
  await q.query(`CREATE TABLE sim_profiles (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), device_id uuid NOT NULL REFERENCES devices(id) ON DELETE CASCADE, display_name varchar(120) NOT NULL, color varchar(12), created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now())`);
  await q.query(`CREATE INDEX ix_sim_profiles_device ON sim_profiles(device_id)`);
  await q.query(`CREATE TABLE waitlist_entries (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), email varchar(320) NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), CONSTRAINT uq_waitlist_email UNIQUE(email))`);
  await q.query(`CREATE TABLE partnership_applications (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), organization varchar(160) NOT NULL, contact_name varchar(160) NOT NULL, email varchar(320) NOT NULL, message text NOT NULL, created_at timestamptz NOT NULL DEFAULT now())`);
  await q.query(`CREATE INDEX ix_partners_created ON partnership_applications(created_at)`);
  await q.query(`CREATE TABLE contact_messages (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name varchar(160) NOT NULL, email varchar(320) NOT NULL, message text NOT NULL, created_at timestamptz NOT NULL DEFAULT now())`);
  await q.query(`CREATE INDEX ix_contact_created ON contact_messages(created_at)`);
  await q.query(`CREATE TABLE audit_logs (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), actor_subject varchar(255), action varchar(100) NOT NULL, resource_type varchar(100), resource_id uuid, created_at timestamptz NOT NULL DEFAULT now())`);
  await q.query(`CREATE INDEX ix_audit_created ON audit_logs(created_at)`);
 }
 async down(q: QueryRunner): Promise<void> { for (const table of ['audit_logs','contact_messages','partnership_applications','waitlist_entries','sim_profiles','devices','users']) await q.query(`DROP TABLE ${table}`); }
}
