import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ColorPalette, getColors, ThemeMode } from './colors';

type AppThemeValue = {
  mode: ThemeMode;
  colors: ColorPalette;
  setMode: (mode: ThemeMode) => void;
};

const AppThemeContext = createContext<AppThemeValue | null>(null);

export function AppThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('dark');

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem('gem-theme-mode').then((storedMode) => {
      if (active && (storedMode === 'light' || storedMode === 'dark')) {
        setMode(storedMode);
      }
    }).catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  const updateMode = (nextMode: ThemeMode) => {
    setMode(nextMode);
    AsyncStorage.setItem('gem-theme-mode', nextMode).catch(() => undefined);
  };

  return (
    <AppThemeContext.Provider value={{ mode, colors: getColors(mode), setMode: updateMode }}>
      {children}
    </AppThemeContext.Provider>
  );
}

export function useAppTheme() {
  const theme = useContext(AppThemeContext);
  if (!theme) throw new Error('useAppTheme must be used within AppThemeProvider');
  return theme;
}