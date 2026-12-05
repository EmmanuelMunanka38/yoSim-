import { useColorScheme } from 'react-native';
import { useDemoStore } from '../store/useDemoStore';
import { colors } from './colors';

export function usePalette() {
  const system = useColorScheme();
  const appearance = useDemoStore(s => s.preferences.appearance);
  const dark = appearance === 'dark' || (appearance === 'system' && system === 'dark');
  return dark
    ? { dark, background: '#101010', surface: '#1C1C1C', text: '#FAFAFA', secondary: '#A3A3A3', border: '#343434', primary: '#E5E5E5', primaryDark: '#343434', accent: '#B5B5B5', error: '#F87171' }
    : { dark, background: colors.background, surface: colors.surface, text: colors.text, secondary: colors.textSecondary, border: colors.border, primary: colors.primary, primaryDark: colors.primaryDark, accent: colors.accent, error: colors.error };
}
