import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'light' | 'dark' | 'system';
type AccentColor = 'emerald' | 'blue' | 'purple' | 'orange' | 'rose';
type FontSize = 'small' | 'medium' | 'large';

interface Settings {
  theme: Theme;
  accentColor: AccentColor;
  fontSize: FontSize;
}

const defaultSettings: Settings = {
  theme: 'system',
  accentColor: 'emerald',
  fontSize: 'medium',
};

interface SettingsContextType extends Settings {
  updateTheme: (theme: Theme) => void;
  updateAccentColor: (color: AccentColor) => void;
  updateFontSize: (size: FontSize) => void;
  resetSettings: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('godot-guide-settings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem('godot-guide-settings', JSON.stringify(settings));
    
    // Apply theme
    const root = window.document.documentElement;
    const isDark = settings.theme === 'dark' || 
      (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    // Apply font size
    root.setAttribute('data-font-size', settings.fontSize);
    
    // Apply accent color
    root.setAttribute('data-accent', settings.accentColor);
  }, [settings]);

  const updateTheme = (theme: Theme) => setSettings(s => ({ ...s, theme }));
  const updateAccentColor = (accentColor: AccentColor) => setSettings(s => ({ ...s, accentColor }));
  const updateFontSize = (fontSize: FontSize) => setSettings(s => ({ ...s, fontSize }));
  const resetSettings = () => setSettings(defaultSettings);

  return (
    <SettingsContext.Provider value={{ 
      ...settings, 
      updateTheme, 
      updateAccentColor, 
      updateFontSize, 
      resetSettings 
    }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
};
