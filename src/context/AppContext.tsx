import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';
import {
  fetchCurrentUser,
  getAuthToken,
  setAuthToken,
  updateUserPreferences,
} from '../lib/api';
import type {ChatMode, UserProfile} from '../types/telechat';

interface PendingPrompt {
  text: string;
  mode: ChatMode;
}

interface AppContextValue {
  currentPath: string;
  navigate: (to: string) => void;
  user: UserProfile | null;
  authLoading: boolean;
  setSession: (token: string, user: UserProfile) => void;
  logout: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  language: string;
  setLanguage: (lang: string) => void;
  pendingPrompt: PendingPrompt | null;
  setPendingPrompt: (prompt: PendingPrompt | null) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({children}: {children: React.ReactNode}) {
  const [currentPath, setCurrentPath] = useState<string>(
    () => window.location.pathname || '/',
  );
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('telechat_theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [language, setLanguageState] = useState<string>(
    () => localStorage.getItem('telechat_language') || 'English',
  );
  const [pendingPrompt, setPendingPrompt] = useState<PendingPrompt | null>(
    null,
  );

  // Sync Tailwind v4 .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('telechat_theme', theme);
  }, [theme]);

  // Handle browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Load authenticated user if token exists
  useEffect(() => {
    const token = getAuthToken();
    if (!token) {
      setAuthLoading(false);
      return;
    }
    fetchCurrentUser()
      .then(({user: profile}) => {
        setUser(profile);
        if (profile.theme === 'dark' || profile.theme === 'light') {
          setTheme(profile.theme);
        }
        if (profile.language) {
          setLanguageState(profile.language);
        }
      })
      .catch(() => {
        setAuthToken(null);
      })
      .finally(() => {
        setAuthLoading(false);
      });
  }, []);

  const navigate = useCallback((to: string) => {
    if (to === window.location.pathname) {
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    window.history.pushState({}, '', to);
    setCurrentPath(to);
    window.scrollTo({top: 0});
  }, []);

  const setSession = useCallback((token: string, profile: UserProfile) => {
    setAuthToken(token);
    setUser(profile);
  }, []);

  const logout = useCallback(() => {
    setAuthToken(null);
    setUser(null);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      if (getAuthToken()) {
        updateUserPreferences({theme: next})
          .then(({user: updated}) => setUser(updated))
          .catch(() => {});
      }
      return next;
    });
  }, []);

  const setLanguage = useCallback((lang: string) => {
    setLanguageState(lang);
    localStorage.setItem('telechat_language', lang);
    if (getAuthToken()) {
      updateUserPreferences({language: lang})
        .then(({user: updated}) => setUser(updated))
        .catch(() => {});
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        currentPath,
        navigate,
        user,
        authLoading,
        setSession,
        logout,
        theme,
        toggleTheme,
        language,
        setLanguage,
        pendingPrompt,
        setPendingPrompt,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
