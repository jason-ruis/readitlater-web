import { useState, useEffect } from 'react';
import { Settings } from '../types/Article';

const STORAGE_KEY = 'readitlater_settings';

const DEFAULT_SETTINGS: Settings = {
  fontSize: 16,
  showArticleCount: true,
  theme: 'system'
};

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  const increaseFontSize = () => {
    if (settings.fontSize < 24) {
      setSettings(prev => ({ ...prev, fontSize: prev.fontSize + 2 }));
    }
  };

  const decreaseFontSize = () => {
    if (settings.fontSize > 12) {
      setSettings(prev => ({ ...prev, fontSize: prev.fontSize - 2 }));
    }
  };

  const toggleArticleCount = () => {
    setSettings(prev => ({ ...prev, showArticleCount: !prev.showArticleCount }));
  };

  const setTheme = (theme: Settings['theme']) => {
    setSettings(prev => ({ ...prev, theme }));
  };

  return {
    settings,
    increaseFontSize,
    decreaseFontSize,
    toggleArticleCount,
    setTheme
  };
}
