export const colors = {
  bg: '#08070b',
  bgSoft: '#0e0c12',
  surface: 'rgba(20,18,26,0.78)',
  surfaceStrong: 'rgba(12,11,16,0.94)',
  surfaceCard: 'rgba(28,26,34,0.55)',
  text: '#ffffff',
  textMuted: 'rgba(255,255,255,0.72)',
  textFaint: 'rgba(255,255,255,0.48)',
  line: 'rgba(255,255,255,0.12)',
  lineStrong: 'rgba(255,255,255,0.22)',
  accent: '#f02d43',
  accentDim: 'rgba(240,45,67,0.18)',
  live: '#ff3048',
  like: '#ff3b52',
  overlayTop: 'rgba(0,0,0,0.38)',
  overlayBottom: 'rgba(8,7,11,0.62)',
  navBg: 'rgba(10,9,14,0.90)',
  navActive: '#ff3048',
  plusFrom: '#b71029',
  plusTo: '#ed233d',
  placeholder: '#1a1720',
};

export const lightColors = {
  ...colors,
  bg: '#f4f6f7',
  bgSoft: '#ffffff',
  surface: 'rgba(255,255,255,0.96)',
  surfaceStrong: 'rgba(255,255,255,0.98)',
  surfaceCard: '#ffffff',
  text: '#17191d',
  textMuted: '#5e6670',
  textFaint: '#858c95',
  line: 'rgba(23,25,29,0.10)',
  lineStrong: 'rgba(23,25,29,0.18)',
  accent: '#c71932',
  accentDim: 'rgba(199,25,50,0.10)',
  live: '#d91e38',
  like: '#e62943',
  overlayTop: 'rgba(0,0,0,0.28)',
  overlayBottom: 'rgba(0,0,0,0.55)',
  navBg: 'rgba(255,255,255,0.96)',
  navActive: '#c71932',
  plusFrom: '#a91228',
  plusTo: '#d91e38',
  placeholder: '#edf0f2',
};

export type ColorPalette = typeof colors;
export type ThemeMode = 'light' | 'dark';

export function getColors(mode: ThemeMode): ColorPalette {
  return mode === 'light' ? lightColors : colors;
}

export const radius = {
  card: 24,
  cardInner: 16,
  pill: 999,
};

export const spacing = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
};

export const NAV_HEIGHT = 62;
