export type ThemeMode = 'light' | 'dark';

export const LIGHT = {
  bg: {
    primary: '#F8FAFC',
    secondary: '#FFFFFF',
    elevated: '#FFFFFF',
    dark1: '#F3F6FA',
  },
  text: {
    primary: '#111827',
    secondary: '#475569',
    tertiary: '#7C8794',
  },
  accent: {
    primary: '#E98A07',
    dark: '#B85F00',
    light: '#FFE3A3',
  },
  border: {
    primary: '#D8E0EA',
    secondary: '#E7ECF2',
  },
};

export const DARK = {
  bg: {
    primary: '#000000',
    secondary: '#1a1a1a',
    elevated: '#0F0F0F',
    dark1: '#050505',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#CCCCCC',
    tertiary: '#999999',
  },
  accent: {
    primary: '#F59E0B',
    dark: '#D97706',
    light: '#FCD34D',
  },
  border: {
    primary: '#333333',
    secondary: '#222222',
  },
};

export type Palette = typeof LIGHT;

export const getPalette = (mode: ThemeMode): Palette => (mode === 'dark' ? DARK : LIGHT);

export const LINKS = {
  website: 'https://www.doxawallet.com',
  telegram: 'https://t.me/DOXAWALLET',
  twitter: 'https://x.com/_DoxaWallet_',
  supportEmail: 'support@doxawallet.com',
  privacy: 'https://doxa-backend.up.railway.app/legal/privacy-policy.html',
  terms: 'https://doxa-backend.up.railway.app/legal/terms-of-service.html',
  playStore: 'https://play.google.com/store/apps/details?id=com.doxawallet.app',
  androidApk: 'https://play.google.com/store/apps/details?id=com.doxawallet.app',
};
