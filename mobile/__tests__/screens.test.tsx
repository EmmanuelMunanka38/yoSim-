import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';
import { createScenario } from '../src/data/mock';
import { useDemoStore } from '../src/store/useDemoStore';
import HomeScreen from '../src/features/home/HomeScreen';
import { NetworkScreen, PackagesScreen, CheckoutScreen } from '../src/features/esim/AddFlowScreens';
import SettingsScreen from '../src/features/settings/SettingsScreen';

const mockPush = jest.fn(); const mockReplace = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush, replace: mockReplace, back: jest.fn(), canGoBack: () => false }),
  usePathname: () => '/',
  Link: ({ children }: { children: ReactNode }) => children,
  Redirect: () => null,
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = require('react-native');
  return { SafeAreaView: View };
});
jest.mock('../src/data/sqliteRepository', () => ({
  demoRepository: { readAll: jest.fn(), writeAll: jest.fn().mockResolvedValue(undefined), loadScenario: jest.fn() },
}));
beforeEach(() => {
  mockPush.mockClear(); mockReplace.mockClear();
  useDemoStore.setState({ ...createScenario('multiple'), ready: true, loading: false, error: null, draft: {} });
});
it('renders the home overview and navigates to a profile', async () => {
  await render(<HomeScreen />);
  expect(screen.getByText(/All your networks/)).toBeTruthy();
  await fireEvent.press(screen.getByLabelText('Open Personal profile'));
  expect(mockPush).toHaveBeenCalledWith({ pathname: '/esim/[id]', params: { id: 'demo-airtel' } });
});
it('shows the no-eSIM state and add action', async () => {
  useDemoStore.setState({ profiles: [] });
  await render(<HomeScreen />);
  expect(screen.getByText('No eSIMs yet')).toBeTruthy();
  await fireEvent.press(screen.getByLabelText('Add your first eSIM'));
  expect(mockPush).toHaveBeenCalledWith('/add/network');
});
it('selects a network and a plan for checkout', async () => {
  const first = await render(<NetworkScreen />);
  await fireEvent.press(screen.getByText('Airtel'));
  expect(useDemoStore.getState().draft.networkId).toBe('airtel');
  await fireEvent.press(screen.getByLabelText('Continue to packages'));
  expect(mockPush).toHaveBeenCalledWith('/add/packages');
  await first.unmount();
  const second = await render(<PackagesScreen />);
  await fireEvent.press(screen.getByText('Daily Connect'));
  expect(useDemoStore.getState().draft.planId).toBe('airtel-data');
  await second.unmount();
  await render(<CheckoutScreen />);
  await fireEvent.press(screen.getByText('M-Pesa'));
  expect(useDemoStore.getState().draft.paymentId).toBe('pay-mpesa');
});
it('persists a settings change through the store', async () => {
  await render(<SettingsScreen />);
  await fireEvent.press(screen.getByText('dark'));
  expect(useDemoStore.getState().preferences.appearance).toBe('dark');
});
