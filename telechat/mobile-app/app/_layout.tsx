import React, { createContext, useContext, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

interface MobileThemeContext {
  isDark: boolean;
  toggleDark: () => void;
  language: string;
  setLanguage: (lang: string) => void;
}

const ThemeCtx = createContext<MobileThemeContext>({
  isDark: true,
  toggleDark: () => {},
  language: 'English',
  setLanguage: () => {},
});

export const useMobileTheme = () => useContext(ThemeCtx);

export default function RootLayout() {
  const [isDark, setIsDark] = useState(true);
  const [language, setLanguage] = useState('English');

  return (
    <ThemeCtx.Provider
      value={{
        isDark,
        toggleDark: () => setIsDark((d) => !d),
        language,
        setLanguage,
      }}
    >
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="auth" />
        <Stack.Screen name="(drawer)" />
      </Stack>
    </ThemeCtx.Provider>
  );
}
