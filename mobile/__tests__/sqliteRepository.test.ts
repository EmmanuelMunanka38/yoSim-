import { createScenario } from '../src/data/mock';
import { demoRepository } from '../src/data/sqliteRepository';

const mockRows = new Map<string, string>();
jest.mock('expo-sqlite', () => ({
  openDatabaseAsync: jest.fn(async () => ({
    execAsync: jest.fn(async () => undefined),
    getAllAsync: jest.fn(async () => Array.from(mockRows, ([key, value]) => ({ key, value }))),
    runAsync: jest.fn(async (_sql: string, key: string, value: string) => { mockRows.set(key, value); }),
    withTransactionAsync: jest.fn(async (task: () => Promise<void>) => task()),
  })),
}));

beforeEach(() => mockRows.clear());
it('restores profiles, preferences, notifications and transactions from SQLite documents', async () => {
  const data = createScenario('multiple');
  data.profiles[0].nickname = 'Saved nickname';
  data.preferences.appearance = 'dark';
  data.notices[0].read = true;
  data.transactions.unshift({ id: 'saved-tx', title: 'Saved demo', amountTzs: 1000, status: 'success', createdAt: '2026-12-05', methodLabel: 'M-Pesa' });
  await demoRepository.writeAll(data);
  const restored = await demoRepository.readAll();
  expect(restored.profiles[0].nickname).toBe('Saved nickname');
  expect(restored.preferences.appearance).toBe('dark');
  expect(restored.notices[0].read).toBe(true);
  expect(restored.transactions.some(item => item.id === 'saved-tx')).toBe(true);
  expect(restored.transactions.length).toBeGreaterThanOrEqual(10);
});
it('upgrades older flat demo activity while preserving local chat replies', async () => {
  const data = createScenario('multiple');
  data.activity = [{ id: 'activity-call-1', type: 'call', title: 'Old sample', subtitle: 'Old flat row', createdAt: '2026-12-01' } as never];
  await demoRepository.writeAll(data);
  const restored = await demoRepository.readAll();
  expect(restored.activity.some(item => item.type === 'call' && item.direction === 'missed')).toBe(true);
  expect(restored.activity.some(item => item.type === 'message' && item.messages.length > 0)).toBe(true);
  expect(restored.activity.filter(item => item.type === 'call')).toHaveLength(12);
  expect(restored.activity.filter(item => item.type === 'message')).toHaveLength(8);
});
it('adds new sample messages without deleting a locally written reply', async () => {
  const data = createScenario('multiple');
  const thread = data.activity.find(item => item.id === 'activity-message-1');
  if (thread?.type !== 'message') throw new Error('Expected demo thread');
  thread.messages = [thread.messages[thread.messages.length - 1], { id: 'local-reply', sender: 'me', body: 'Local reply', createdAt: '2026-12-06T09:00:00Z' }];
  await demoRepository.writeAll(data);
  const restored = await demoRepository.readAll();
  const saved = restored.activity.find(item => item.id === 'activity-message-1');
  if (saved?.type !== 'message') throw new Error('Expected restored thread');
  expect(saved.messages.length).toBeGreaterThan(2);
  expect(saved.messages.at(-1)?.body).toBe('Local reply');
  expect(saved.subtitle).toBe('Local reply');
});
