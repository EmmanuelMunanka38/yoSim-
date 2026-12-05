import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { createScenario } from '../src/data/mock';
import { useDemoStore } from '../src/store/useDemoStore';
import ActivityScreen from '../src/features/activity/ActivityScreen';
import { CallDetailScreen, MessageDetailScreen, TransactionDetailScreen } from '../src/features/activity/ActivityDetails';

const mockPush = jest.fn();
let mockId = 'activity-call-1';
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush, replace: jest.fn(), back: jest.fn(), canGoBack: () => false }),
  useLocalSearchParams: () => ({ id: mockId }),
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = require('react-native');
  return { SafeAreaView: View };
});
jest.mock('../src/data/sqliteRepository', () => ({
  demoRepository: { readAll: jest.fn(), writeAll: jest.fn().mockResolvedValue(undefined), loadScenario: jest.fn() },
}));
beforeEach(() => {
  mockPush.mockClear(); mockId = 'activity-call-1';
  useDemoStore.setState({ ...createScenario('multiple'), ready: true, loading: false, error: null, draft: {} });
});

it('filters call directions and opens a call detail', async () => {
  await render(<ActivityScreen />);
  expect(screen.getByLabelText('Open call with Amina Joseph')).toBeTruthy();
  await fireEvent.press(screen.getByText('Missed'));
  expect(screen.getByLabelText('Open call with Neema K.')).toBeTruthy();
  await fireEvent.press(screen.getByLabelText('Open call with Neema K.'));
  expect(mockPush).toHaveBeenCalledWith({ pathname: '/activity/calls/[id]', params: { id: 'activity-call-3' } });
  mockId = 'activity-call-3';
  await render(<CallDetailScreen />);
  expect(screen.getByText('Not connected')).toBeTruthy();
});

it('opens a chat, marks it read, and saves a demo message', async () => {
  const list = await render(<ActivityScreen />);
  await fireEvent.press(screen.getByText('Messages'));
  await fireEvent.press(screen.getByLabelText('Open chat with Amina Joseph'));
  expect(mockPush).toHaveBeenCalledWith({ pathname: '/activity/messages/[id]', params: { id: 'activity-message-1' } });
  await list.unmount();
  mockId = 'activity-message-1';
  await render(<MessageDetailScreen />);
  expect(screen.getByTestId('message-list')).toBeTruthy();
  expect(screen.getByTestId('message-composer')).toBeTruthy();
  await waitFor(() => expect(useDemoStore.getState().activity.find(item => item.id === mockId && item.type === 'message')).toMatchObject({ unread: false }));
  await fireEvent.changeText(screen.getByLabelText('Demo message'), 'See you at 3.');
  await fireEvent.press(screen.getByLabelText('Send demo message'));
  await waitFor(() => expect(screen.getByText('See you at 3.')).toBeTruthy());
});

it('opens an individual transaction', async () => {
  const list = await render(<ActivityScreen />);
  await fireEvent.press(screen.getByText('Transactions'));
  await fireEvent.press(screen.getByLabelText('Open transaction Daily Connect · demo'));
  expect(mockPush).toHaveBeenCalledWith({ pathname: '/activity/transactions/[id]', params: { id: 'tx-1' } });
  await list.unmount();
  mockId = 'tx-1';
  await render(<TransactionDetailScreen />);
  expect(screen.getByText('M-Pesa')).toBeTruthy();
  expect(screen.getByText('tx-1')).toBeTruthy();
});
