import { useMatchStore } from '../store/matchStore';
import './Header.css';

export function Header() {
  const darkMode = useMatchStore((s) => s.darkMode);
  const toggleDarkMode = useMatchStore((s) => s.toggleDarkMode);

  return (
    <header className="header">
      <div className="header-brand">
        <span className="header-logo">🏸</span>
        <h1 className="header-title">Serve Tracker</h1>
      </div>
      <div className="header-actions">
        <button
          className="theme-toggle"
          onClick={toggleDarkMode}
          aria-label="Toggle dark mode"
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}
