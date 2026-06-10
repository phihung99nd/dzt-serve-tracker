import { useMatchStore } from '../store/matchStore';
import { Scoreboard } from './Scoreboard';
import { CourtView } from './CourtView';
import { InfoPanel } from './InfoPanel';
import { Controls } from './Controls';
import './MatchScreen.css';

export function MatchScreen() {
  const matchState = useMatchStore((s) => s.matchState);

  if (!matchState) return null;

  return (
    <div className="match-screen">
      <Scoreboard matchState={matchState} />
      <CourtView matchState={matchState} />
      <InfoPanel matchState={matchState} />
      <Controls matchState={matchState} />
    </div>
  );
}
