import { createScenario } from '../src/data/mock';
import { demoRepository } from '../src/data/sqliteRepository';
import { useDemoStore } from '../src/store/useDemoStore';

jest.mock('../src/data/sqliteRepository', () => ({
  demoRepository: { readAll: jest.fn(), writeAll: jest.fn().mockResolvedValue(undefined), loadScenario: jest.fn() },
}));
const write = demoRepository.writeAll as jest.Mock;
beforeEach(() => {
  jest.clearAllMocks();
  write.mockResolvedValue(undefined);
  useDemoStore.setState({ ...createScenario('multiple'), ready: true, loading: false, error: null, draft: {} });
});
describe('persisted demo actions', () => {
  it('adds an eSIM after mock checkout and records a transaction', async () => {
    const store = useDemoStore.getState();
    store.setDraft({ networkId: 'airtel', planId: 'airtel-data', paymentId: 'pay-mpesa' });
    const profileId = await useDemoStore.getState().completeCheckout('success');
    expect(profileId).toBeTruthy();
    expect(useDemoStore.getState().profiles.some(p => p.id === profileId)).toBe(true);
    expect(useDemoStore.getState().transactions[0].status).toBe('success');
    expect(write).toHaveBeenCalled();
  });
  it('does not add a profile after failed payment', async () => {
    const before = useDemoStore.getState().profiles.length;
    useDemoStore.getState().setDraft({ networkId: 'airtel', planId: 'airtel-data', paymentId: 'pay-mpesa' });
    await useDemoStore.getState().completeCheckout('failed');
    expect(useDemoStore.getState().profiles).toHaveLength(before);
    expect(useDemoStore.getState().transactions[0].status).toBe('failed');
  });
  it('renames, sets preferred SIM, and removes one profile', async () => {
    await useDemoStore.getState().updateProfile('demo-airtel', { nickname: 'Main line' });
    expect(useDemoStore.getState().profiles[0].nickname).toBe('Main line');
    await useDemoStore.getState().setPreferred('demo-yas', 'preferredSms');
    expect(useDemoStore.getState().profiles.find(p => p.id === 'demo-yas')?.preferredSms).toBe(true);
    expect(useDemoStore.getState().profiles.find(p => p.id === 'demo-airtel')?.preferredSms).toBe(false);
    await useDemoStore.getState().removeProfile('demo-airtel');
    expect(useDemoStore.getState().profiles.some(p => p.id === 'demo-airtel')).toBe(false);
  });
  it('handles notifications, payment methods, and settings', async () => {
    await useDemoStore.getState().markAllRead();
    expect(useDemoStore.getState().notices.every(n => n.read)).toBe(true);
    await useDemoStore.getState().deleteNotice('notice-1');
    expect(useDemoStore.getState().notices.some(n => n.id === 'notice-1')).toBe(false);
    await useDemoStore.getState().addPayment('card');
    const card = useDemoStore.getState().payments.find(m => m.kind === 'card');
    expect(card?.detail).toContain('Demo');
    await useDemoStore.getState().removePayment(card!.id);
    expect(useDemoStore.getState().payments.some(m => m.id === card!.id)).toBe(false);
    await useDemoStore.getState().updatePreferences({ appearance: 'dark', language: 'sw' });
    expect(useDemoStore.getState().preferences).toMatchObject({ appearance: 'dark', language: 'sw' });
    expect(write).toHaveBeenCalled();
  });
  it('persists read state and local demo chat replies', async () => {
    await useDemoStore.getState().markThreadRead('activity-message-1');
    await useDemoStore.getState().sendDemoMessage('activity-message-1', '  See you there.  ');
    const thread = useDemoStore.getState().activity.find(item => item.id === 'activity-message-1');
    expect(thread).toMatchObject({ type: 'message', unread: false, subtitle: 'See you there.' });
    if (thread?.type !== 'message') throw new Error('Expected demo chat');
    expect(thread.messages.at(-1)).toMatchObject({ sender: 'me', body: 'See you there.' });
    expect(write).toHaveBeenCalledWith(expect.objectContaining({ activity: expect.arrayContaining([expect.objectContaining({ id: 'activity-message-1', subtitle: 'See you there.' })]) }));
  });
});
