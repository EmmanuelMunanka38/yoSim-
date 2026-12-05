import { useColorScheme } from 'react-native';
import { useDemoStore } from '../store/useDemoStore';
import { colors } from './colors';

export function usePalette() {
  const system = useColorScheme();
  const appearance = useDemoStore(s => s.preferences.appearance);
  const dark = appearance === 'dark' || (appearance === 'system' && system === 'dark');
  return dark
    ? { dark, background: '#0B1520', surface: '#142331', text: '#F5F7FA', secondary: '#A9BAC8', border: '#29404E', primary: '#61C4D4', primaryDark: '#0E7490', accent: '#34D399', error: '#F87171' }
    : { dark, background: colors.background, surface: colors.surface, text: colors.text, secondary: colors.textSecondary, border: colors.border, primary: colors.primary, primaryDark: colors.primaryDark, accent: colors.accent, error: colors.error };
}
