import { Platform, StatusBar } from 'react-native';

export const colors = {
  background: '#FFFAF7',
  surface: '#FFFFFF',
  primary: '#F97316',
  primaryPressed: '#E3620F',
  peach: '#FFF0E6',
  text: '#1E1E1E',
  textSecondary: '#6E6E73',
  textMuted: '#9A9A9A',
  border: '#EDE9E5',
  borderSelected: '#F97316',
  progressInactive: '#F2E9E3',
  success: '#2E9B62',
  overlay: 'rgba(25, 25, 25, 0.52)',
} as const;

export const spacing = {
  screen: 22,
  footerBottom: Platform.OS === 'android' ? 26 : 18,
  statusBarTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0,
} as const;

export const typography = {
  fontFamily: Platform.OS === 'android' ? 'sans-serif' : undefined,
} as const;

export const placeholderTones = [
  '#F6E3D6',
  '#EFE2DA',
  '#F3DCCB',
  '#E9E2DC',
  '#F7E7DA',
  '#EDE0D4',
] as const;
