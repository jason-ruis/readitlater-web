import { Settings as SettingsType, Theme } from '../types/Article';
import './Settings.css';

interface SettingsProps {
  settings: SettingsType;
  onClose: () => void;
  onIncreaseFontSize: () => void;
  onDecreaseFontSize: () => void;
  onToggleArticleCount: () => void;
  onSetTheme: (theme: Theme) => void;
}

export function Settings({
  settings,
  onClose,
  onIncreaseFontSize,
  onDecreaseFontSize,
  onToggleArticleCount,
  onSetTheme
}: SettingsProps) {
  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-modal" onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <h2>Settings</h2>
          <button className="close-button" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="settings-content">
          {/* Theme */}
          <div className="settings-section">
            <h3>Theme</h3>
            <div className="theme-options">
              <button
                className={`theme-option ${settings.theme === 'light' ? 'active' : ''}`}
                onClick={() => onSetTheme('light')}
              >
                Light
              </button>
              <button
                className={`theme-option ${settings.theme === 'dark' ? 'active' : ''}`}
                onClick={() => onSetTheme('dark')}
              >
                Dark
              </button>
              <button
                className={`theme-option ${settings.theme === 'system' ? 'active' : ''}`}
                onClick={() => onSetTheme('system')}
              >
                System
              </button>
            </div>
          </div>

          {/* Font Size */}
          <div className="settings-section">
            <h3>Font Size</h3>
            <div className="font-size-control">
              <button onClick={onDecreaseFontSize} disabled={settings.fontSize <= 12}>
                A-
              </button>
              <span className="font-size-value">{settings.fontSize}pt</span>
              <button onClick={onIncreaseFontSize} disabled={settings.fontSize >= 24}>
                A+
              </button>
            </div>
          </div>

          {/* Article Count */}
          <div className="settings-section">
            <h3>Display</h3>
            <label className="toggle-option">
              <span>Show article count</span>
              <input
                type="checkbox"
                checked={settings.showArticleCount}
                onChange={onToggleArticleCount}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
