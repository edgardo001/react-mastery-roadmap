import React, { createContext, useContext, useState } from 'react';

export const colors = {
  primary: '#4A90D9',
  secondary: '#6C63FF',
  background: '#F5F7FA',
  card: '#FFFFFF',
  text: '#1A1A2E',
  textSecondary: '#4A4A6A',
  textMuted: '#9E9E9E',
  error: '#F44336',
  border: '#E0E0E0',
  priorityLow: '#4CAF50',
  priorityMedium: '#FF9800',
  priorityHigh: '#F44336',
};

export const darkColors = {
  primary: '#5BA3E6',
  secondary: '#7C73FF',
  background: '#121212',
  card: '#1E1E2E',
  text: '#E8E8F0',
  textSecondary: '#B0B0C8',
  textMuted: '#6B6B80',
  error: '#EF5350',
  border: '#2A2A3E',
  priorityLow: '#66BB6A',
  priorityMedium: '#FFA726',
  priorityHigh: '#EF5350',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const fontSizes = {
  sm: 12,
  md: 14,
  lg: 16,
  xl: 20,
  xxl: 28,
  title: 32,
};

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState('light');

  const theme = mode === 'dark' ? darkColors : colors;

  const toggleTheme = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, mode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return {
      theme: colors,
      mode: 'light',
      toggleTheme: () => {},
      colors,
      darkColors,
    };
  }
  return { ...ctx, colors, darkColors };
}
