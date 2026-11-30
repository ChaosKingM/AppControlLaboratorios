import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'accessibility_settings';

const LIGHT_PALETTE = {
  canvas: '#FAFAFC',
  card: '#FFFFFF',
  surface: '#F6F6F8',
  track: '#F3F3F7',
  outline: '#E6E6EC',
  divider: '#ECECF2',
  text: '#16161A',
  secondary: '#525260',
  primary: '#8A151B',
  primaryOnSoft: '#8A151B',
  rose: '#FCEBEC',
  royal: '#EBF0FF',
  accent: '#3460DB',
  disabledFill: '#F0F0F4',
  disabledText: '#9A9AA8',
  greenFill: '#E7F8F0',
  greenDot: '#12B76A',
  greenText: '#067647',
  redFill: '#FEECEB',
  redDot: '#F04438',
  redText: '#B42318',
  amberFill: '#FEF5E7',
  amberDot: '#F79009',
  amberText: '#924E00',
  white: '#FFFFFF',
};

const DARK_PALETTE = {
  canvas: '#16161A',
  card: '#1E1E24',
  surface: '#26262F',
  track: '#26262F',
  outline: '#2C2C36',
  divider: '#2C2C36',
  text: '#F5F5F7',
  secondary: '#A8A8B8',
  primary: '#B4232A',
  primaryOnSoft: '#FCA5A5',
  rose: '#2E1B1E',
  royal: '#1E2538',
  accent: '#5B82FF',
  disabledFill: '#2A2A34',
  disabledText: '#7A7A8C',
  greenFill: '#142920',
  greenDot: '#34D399',
  greenText: '#6EE7B7',
  redFill: '#331A1D',
  redDot: '#F87171',
  redText: '#FCA5A5',
  amberFill: '#332614',
  amberDot: '#FBBF24',
  amberText: '#FCD34D',
  white: '#FFFFFF',
};

const DEFAULT_SETTINGS = {
  theme: 'light',
  textScale: 1,
  highContrast: false,
};

const AccessibilityContext = createContext(null);

export function AccessibilityProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          setSettings({
            theme: parsed.theme === 'dark' ? 'dark' : 'light',
            textScale: parsed.textScale === 1.2 ? 1.2 : 1,
            highContrast: Boolean(parsed.highContrast),
          });
        }
      } catch {
        // Mantiene valores por defecto si no se puede leer AsyncStorage
      }
    };

    loadSettings();
  }, []);

  const updateSettings = useCallback(async (nextSettings) => {
    const normalized = {
      theme: nextSettings.theme === 'dark' ? 'dark' : 'light',
      textScale: nextSettings.textScale === 1.2 ? 1.2 : 1,
      highContrast: Boolean(nextSettings.highContrast),
    };
    setSettings(normalized);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // Ignora error de persistencia para no bloquear la UI
    }
  }, []);

  const colors = useMemo(() => {
    const base = settings.theme === 'dark' ? DARK_PALETTE : LIGHT_PALETTE;
    if (!settings.highContrast) {
      return base;
    }

    if (settings.theme === 'dark') {
      return {
        ...base,
        canvas: '#0B0B0E',
        card: '#14141A',
        outline: '#5A5A6E',
        divider: '#4A4A5C',
        text: '#FFFFFF',
        secondary: '#D4D4E0',
      };
    }

    return {
      ...base,
      canvas: '#FFFFFF',
      outline: '#6B6B7B',
      divider: '#9A9AA8',
      text: '#000000',
      secondary: '#26262F',
    };
  }, [settings.theme, settings.highContrast]);

  const scaleFont = useCallback(
    (size) => Math.round(size * settings.textScale),
    [settings.textScale]
  );

  const value = useMemo(
    () => ({
      ...settings,
      isDark: settings.theme === 'dark',
      colors,
      scaleFont,
      updateSettings,
    }),
    [settings, colors, scaleFont, updateSettings]
  );

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility debe usarse dentro de un AccessibilityProvider');
  }
  return context;
}
