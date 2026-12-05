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
  expect(restored.transactions[0].id).toBe('saved-tx');
});
it('upgrades older flat demo activity while preserving local chat replies', async () => {
  const data = createScenario('multiple');
  data.activity = [{ id: 'activity-call-1', type: 'call', title: 'Old sample', subtitle: 'Old flat row', createdAt: '2026-12-01' } as never];
  await demoRepository.writeAll(data);
  const restored = await demoRepository.readAll();
  expect(restored.activity.some(item => item.type === 'call' && item.direction === 'missed')).toBe(true);
  expect(restored.activity.some(item => item.type === 'message' && item.messages.length > 0)).toBe(true);
});
