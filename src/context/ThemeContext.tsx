import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppTheme } from '../types';

interface ThemeContextType {
  theme: AppTheme;
  toggleTheme: () => void;
  setTheme: (theme: AppTheme) => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<AppTheme>(() => {
    try {
      const saved = localStorage.getItem('arogya_app_theme');
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
      return 'dark'; // Default to high-contrast clinical dark
    } catch {
      return 'dark';
    }
  });

  const setTheme = (newTheme: AppTheme) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem('arogya_app_theme', newTheme);
    } catch (e) {
      console.warn('Unable to persist theme to localStorage', e);
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    try {
      if (typeof document === 'undefined') return;
      const root = document.documentElement;
      const body = document.body;
      if (!root) return;

      if (theme === 'dark') {
        root.classList.add('dark');
        root.classList.remove('light');
        if (root && root.style) root.style.colorScheme = 'dark';
        if (body && body.style) {
          body.style.backgroundColor = '#020617'; // slate-950
          body.style.color = '#f8fafc'; // slate-50
        }
      } else {
        root.classList.add('light');
        root.classList.remove('dark');
        if (root && root.style) root.style.colorScheme = 'light';
        if (body && body.style) {
          body.style.backgroundColor = '#f8fafc'; // slate-50
          body.style.color = '#0f172a'; // slate-900
        }
      }
    } catch (e) {
      console.warn('Theme switch error', e);
    }
  }, [theme]);

  const isDark = theme === 'dark';

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
