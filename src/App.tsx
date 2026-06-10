import { useEffect } from 'react';
import { useMatchStore } from './store/matchStore';
import { Header } from './components/Header';
import { SetupScreen } from './components/SetupScreen';
import { MatchScreen } from './components/MatchScreen';
import './App.css';

function App() {
  const phase = useMatchStore((s) => s.phase);
  const darkMode = useMatchStore((s) => s.darkMode);

  // Apply dark mode to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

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
