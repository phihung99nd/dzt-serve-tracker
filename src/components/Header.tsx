import { useTranslation } from '../i18n';
import { useMatchStore } from '../store/matchStore';
import './Header.css';

export function Header() {
  const { t, language } = useTranslation();
  const darkMode = useMatchStore((s) => s.darkMode);
  const toggleDarkMode = useMatchStore((s) => s.toggleDarkMode);
  const setLanguage = useMatchStore((s) => s.setLanguage);

  return (
    <header className="header">
      <div className="header-brand">
        <span className="header-logo">🏸</span>
        <h1 className="header-title">{t.app.title}</h1>
      </div>
      <div className="header-actions">
        <button
          type="button"
          className="language-toggle"
          onClick={() => setLanguage(language === 'vi' ? 'en' : 'vi')}
          aria-label={t.header.ariaSwitchLanguage}
          title={language === 'vi' ? 'English' : 'Tiếng Việt'}
        >
          {language === 'vi' ? 'EN' : 'VI'}
        </button>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleDarkMode}
          aria-label={t.header.ariaToggleTheme}
          title={darkMode ? t.header.switchToLight : t.header.switchToDark}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}
