import { useState, useEffect, useCallback } from 'react';
import { ReaderSettings } from '../types';

const STORAGE_KEY_SETTINGS = 'md_reader_settings_v2';

export const DEFAULT_SETTINGS: ReaderSettings = {
  fontFamily: 'sans',
  fontSize: 16,
  lineHeight: 1.7,
  contentWidth: 'medium',
  theme: 'light',
  showLineNumbers: true,
  showWordCount: true,
  showTOC: false,
  autoScrollSync: true,
};

export function useReaderSettings() {
  const [settings, setSettings] = useState<ReaderSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SETTINGS);
      if (saved) return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    } catch (e) {
      console.error('Failed to parse settings from storage', e);
    }
    return DEFAULT_SETTINGS;
  });

  // Persist Settings
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
    } catch (e) {}
  }, [settings]);

  // Synchronize Dark Mode with Document HTML Root
  useEffect(() => {
    const isDark = settings.theme === 'dark' || settings.theme === 'midnight';
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.theme]);

  // Update Settings Partial
  const updateSettings = useCallback((newSettings: Partial<ReaderSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  }, []);

  const toggleTheme = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' || prev.theme === 'midnight' ? 'light' : 'dark',
    }));
  }, []);

  const toggleTOC = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      showTOC: !prev.showTOC,
    }));
  }, []);

  return {
    settings,
    updateSettings,
    toggleTheme,
    toggleTOC,
  };
}
