import { useTranslation } from '../i18n';
import type { MatchStateWithHistory } from '../types';
import { useMatchStore } from '../store/matchStore';
import './Controls.css';

interface ControlsProps {
  matchState: MatchStateWithHistory;
}

export function Controls({ matchState }: ControlsProps) {
  const { t } = useTranslation();
  const scorePointForTeam = useMatchStore((s) => s.scorePointForTeam);
  const undo = useMatchStore((s) => s.undo);
  const resetMatch = useMatchStore((s) => s.resetMatch);
  const newMatch = useMatchStore((s) => s.newMatch);

  const { teamA, teamB, gameOver, history } = matchState;
  const canUndo = history.length > 0;

  return (
    <div className="controls">
      <div className="controls-inner">
        {/* Score Buttons */}
        <div className="score-buttons">
          <button
            className="score-btn score-btn-a"
            onClick={() => scorePointForTeam('A')}
            disabled={gameOver}
            id="score-team-a"
          >
            <span className="score-btn-label">{teamA.name}</span>
            <span className="score-btn-value">{t.controls.point}</span>
          </button>
          <button
            className="score-btn score-btn-b"
            onClick={() => scorePointForTeam('B')}
            disabled={gameOver}
            id="score-team-b"
          >
            <span className="score-btn-label">{teamB.name}</span>
            <span className="score-btn-value">{t.controls.point}</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button
            className="action-btn"
            onClick={undo}
            disabled={!canUndo}
            id="undo-btn"
          >
            ↩️ {t.controls.undo}
          </button>
          <button
            className="action-btn danger"
            onClick={resetMatch}
            disabled={!canUndo}
            id="reset-btn"
          >
            🔄 {t.controls.reset}
          </button>
          <button
            className="action-btn"
            onClick={newMatch}
            id="new-match-btn"
          >
            ✨ {t.controls.newMatch}
          </button>
        </div>
      </div>
    </div>
  );
}
