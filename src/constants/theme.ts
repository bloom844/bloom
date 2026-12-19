import { Platform } from 'react-native';

/** Native-fallback palette — keep in sync with the Bloom tokens in global.css. */
export const Colors = {
  light: {
    text: '#1A1712',
    background: '#F7F4EF',
    backgroundElement: '#FBF9F5',
    backgroundSelected: '#EDDCC0',
    textSecondary: '#777068',
    gold: '#8C6A35',
    goldSoft: '#EDDCC0',
    hero: '#1C1912',
    onHero: '#F8F1E6',
    line: '#E7E1D7',
    mutedGold: '#A88C5C',
    moss: '#4A6B43',
    mossSoft: '#E1E7D9',
    clay: '#9B4437',
    skySoft: '#E4EEF7',
    sky: '#4F7391',
    heroFade: 'rgba(28, 25, 18, 0.94)',
    heroClear: 'rgba(28, 25, 18, 0)',
    heroTrack: 'rgba(248, 241, 230, 0.24)',
    surfaceFade: 'rgba(251, 249, 245, 0.96)',
    surfaceClear: 'rgba(251, 249, 245, 0)',
    inkSoft: 'rgba(26, 23, 18, 0.08)',
    goldSoftTint: 'rgba(237, 220, 192, 0.55)',
  },
  dark: {
    text: '#1A1712',
    background: '#F7F4EF',
    backgroundElement: '#FBF9F5',
    backgroundSelected: '#EDDCC0',
    textSecondary: '#777068',
    gold: '#8C6A35',
    goldSoft: '#EDDCC0',
    hero: '#1C1912',
    onHero: '#F8F1E6',
    line: '#E7E1D7',
    mutedGold: '#A88C5C',
    moss: '#4A6B43',
    mossSoft: '#E1E7D9',
    clay: '#9B4437',
    skySoft: '#E4EEF7',
    sky: '#4F7391',
    heroFade: 'rgba(28, 25, 18, 0.94)',
    heroClear: 'rgba(28, 25, 18, 0)',
    heroTrack: 'rgba(248, 241, 230, 0.24)',
    surfaceFade: 'rgba(251, 249, 245, 0.96)',
    surfaceClear: 'rgba(251, 249, 245, 0)',
    inkSoft: 'rgba(26, 23, 18, 0.08)',
    goldSoftTint: 'rgba(237, 220, 192, 0.55)',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: { sans: 'system-ui', serif: 'Cormorant Garamond', quote: 'EB Garamond', mono: 'ui-monospace' },
  default: { sans: 'normal', serif: 'Cormorant Garamond', quote: 'EB Garamond', mono: 'monospace' },
  web: { sans: 'var(--font-display)', serif: 'Cormorant Garamond', quote: 'EB Garamond', mono: 'var(--font-mono)' },
});

export const BottomTabInset = 96;
export const MaxContentWidth = 800;
