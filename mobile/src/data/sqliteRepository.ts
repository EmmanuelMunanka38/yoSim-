import * as SQLite from 'expo-sqlite';
import type { DemoData, EsimProfile, EsimRepository, Scenario } from '../domain/types';
import { createScenario, seededActivity, seededTransactions } from './mock';

const keys = ['profiles', 'notices', 'payments', 'transactions', 'activity', 'preferences', 'scenario'] as const;
let databasePromise: Promise<SQLite.SQLiteDatabase> | undefined;
let writeQueue: Promise<void> = Promise.resolve();

async function database(): Promise<SQLite.SQLiteDatabase> {
  databasePromise ??= SQLite.openDatabaseAsync('yosim-demo.db').then(async db => {
    await db.execAsync('PRAGMA journal_mode = WAL; CREATE TABLE IF NOT EXISTS demo_documents (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL);');
    return db;
  }).catch(cause => { databasePromise = undefined; throw cause; });
  return databasePromise;
}

export class SqliteDemoRepository implements EsimRepository {
  async readAll(): Promise<DemoData> {
    const db = await database();
    const rows = await db.getAllAsync<{ key: string; value: string }>('SELECT key, value FROM demo_documents');
    if (rows.length === 0) {
      const seed = createScenario('multiple');
      await this.writeAll(seed);
      return seed;
    }
    const values = Object.fromEntries(rows.map(row => [row.key, JSON.parse(row.value)])) as Partial<DemoData>;
    const fallback = createScenario('multiple');
    return {
      profiles: values.profiles ?? fallback.profiles,
      notices: values.notices ?? fallback.notices,
      payments: values.payments ?? fallback.payments,
      transactions: (() => {
        const saved = values.transactions ?? [];
        return [...saved, ...seededTransactions().filter(sample => !saved.some(item => item.id === sample.id))]
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      })(),
      activity: (() => {
        const saved = values.activity ?? [];
        const seeded = seededActivity();
        return [
          ...seeded.map(sample => {
            const existing = saved.find(item => item.id === sample.id);
            if (!existing) return sample;
            if (existing.type === 'call' && 'direction' in existing) return existing;
            if (existing.type === 'message' && 'messages' in existing && sample.type === 'message') {
              const messages = [...existing.messages, ...sample.messages.filter(message => !existing.messages.some(savedMessage => savedMessage.id === message.id))]
                .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
              const latest = messages[messages.length - 1];
              return { ...existing, messages, subtitle: latest?.body ?? existing.subtitle, createdAt: latest?.createdAt ?? existing.createdAt };
            }
            return sample;
          }),
          ...saved.filter(item => !seeded.some(sample => sample.id === item.id)),
        ].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      })(),
      preferences: values.preferences ?? fallback.preferences,
      scenario: values.scenario ?? fallback.scenario,
    };
  }
  async writeAll(data: DemoData): Promise<void> {
    const snapshot = JSON.parse(JSON.stringify(data)) as DemoData;
    writeQueue = writeQueue.catch(() => undefined).then(async () => {
      const db = await database();
      await db.withTransactionAsync(async () => {
        for (const key of keys) {
          await db.runAsync(
            'INSERT INTO demo_documents (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
            key,
            JSON.stringify(snapshot[key]),
          );
        }
      });
    });
    return writeQueue;
  }
  async getAll(): Promise<EsimProfile[]> { return (await this.readAll()).profiles; }
  async getById(id: string): Promise<EsimProfile | null> { return (await this.getAll()).find(p => p.id === id) ?? null; }
  async add(profile: EsimProfile): Promise<void> {
    const data = await this.readAll();
    if (data.profiles.some(p => p.id === profile.id)) throw new Error('Profile already exists');
    await this.writeAll({ ...data, profiles: [...data.profiles, profile] });
  }
  async update(profile: EsimProfile): Promise<void> {
    const data = await this.readAll();
    if (!data.profiles.some(p => p.id === profile.id)) throw new Error('Profile not found');
    await this.writeAll({ ...data, profiles: data.profiles.map(p => p.id === profile.id ? profile : p) });
  }
  async remove(id: string): Promise<void> {
    const data = await this.readAll();
    await this.writeAll({ ...data, profiles: data.profiles.filter(p => p.id !== id) });
  }
  async loadScenario(scenario: Scenario): Promise<DemoData> {
    const data = createScenario(scenario);
    await this.writeAll(data);
    return data;
  }
}
export const demoRepository = new SqliteDemoRepository();
