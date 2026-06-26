import { useEffect, useState } from 'react';
import { useTranslation } from '../i18n';
import type { MatchStateWithHistory } from '../types';
import './Scoreboard.css';

interface ScoreboardProps {
  matchState: MatchStateWithHistory;
}

export function Scoreboard({ matchState }: ScoreboardProps) {
  const { t } = useTranslation();
  const { teamA, teamB, servingTeam, gameOver, winner } = matchState;
  const [bumpA, setBumpA] = useState(false);
  const [bumpB, setBumpB] = useState(false);

  // Trigger score bump animation
  useEffect(() => {
    setBumpA(true);
    const t = setTimeout(() => setBumpA(false), 300);
    return () => clearTimeout(t);
  }, [teamA.score]);

  useEffect(() => {
    setBumpB(true);
    const t = setTimeout(() => setBumpB(false), 300);
    return () => clearTimeout(t);
  }, [teamB.score]);

  return (
    <div>
      <div className="scoreboard glass-panel">
        {/* Team A */}
        <div className="score-team team-a-section">
          <div className="score-team-name">
            {teamA.name}
            {servingTeam === 'A' && !gameOver && (
              <span className="serving-badge">🏸 {t.scoreboard.serving}</span>
            )}
          </div>
          <div className={`score-value team-a ${bumpA ? 'bumping' : ''}`}>
            {teamA.score}
          </div>
        </div>

        {/* Separator */}
        <div className="score-separator">
          <span className="score-separator-dash">–</span>
          <span className="score-separator-label">{t.scoreboard.score}</span>
        </div>

        {/* Team B */}
        <div className="score-team team-b-section">
          <div className="score-team-name">
            {teamB.name}
            {servingTeam === 'B' && !gameOver && (
              <span className="serving-badge">🏸 {t.scoreboard.serving}</span>
            )}
          </div>
          <div className={`score-value team-b ${bumpB ? 'bumping' : ''}`}>
            {teamB.score}
          </div>
        </div>
      </div>

      {gameOver && winner && (
        <div className="winner-banner animate-scale-in">
          <h3>🏆 {winner === 'A' ? teamA.name : teamB.name} {t.scoreboard.wins}</h3>
          <p>{t.scoreboard.finalScore}: {teamA.score} – {teamB.score}</p>
        </div>
      )}
    </div>
  );
}
