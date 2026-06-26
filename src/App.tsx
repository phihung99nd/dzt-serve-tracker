import { useEffect } from 'react';
import { translations } from './i18n';
import { useMatchStore } from './store/matchStore';
import { Header } from './components/Header';
import { SetupScreen } from './components/SetupScreen';
import { MatchScreen } from './components/MatchScreen';
import './App.css';

function App() {
  const phase = useMatchStore((s) => s.phase);
  const darkMode = useMatchStore((s) => s.darkMode);
  const language = useMatchStore((s) => s.language);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `🏸 ${translations[language].app.title}`;
  }, [language]);

  return (
    <div className="app">
      <Header />
      <main className="app-main">
        {phase === 'setup' && <SetupScreen />}
        {(phase === 'playing' || phase === 'finished') && <MatchScreen />}
      </main>
    </div>
  );
}

export default App;
