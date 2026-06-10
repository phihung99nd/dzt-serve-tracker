import type { MatchStateWithHistory } from '../types';
import { getServerSide } from '../engine/serviceEngine';
import './InfoPanel.css';

interface InfoPanelProps {
  matchState: MatchStateWithHistory;
}

function findPlayerName(matchState: MatchStateWithHistory, playerId: string): string {
  const allPlayers = [
    ...matchState.teamA.players,
    ...matchState.teamB.players,
  ];
  return allPlayers.find((p) => p.id === playerId)?.name ?? '—';
}

export function InfoPanel({ matchState }: InfoPanelProps) {
  const servingTeam = matchState.servingTeam === 'A' ? matchState.teamA : matchState.teamB;
  const serverName = findPlayerName(matchState, matchState.serverId);
  const receiverName = findPlayerName(matchState, matchState.receiverId);
  const serviceSide = getServerSide(servingTeam.score);

  return (
    <div className="info-panel">
      <div className="info-grid">
        <div className="info-item">
          <span className="info-label">Server</span>
          <span className="info-value">
            <span className="emoji">🏸</span> {serverName}
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">Receiver</span>
          <span className="info-value">
            <span className="emoji">🎯</span> {receiverName}
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">Service Side</span>
          <span className="info-value">
            {serviceSide === 'right' ? '➡️' : '⬅️'} {serviceSide.charAt(0).toUpperCase() + serviceSide.slice(1)}
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">Rally</span>
          <span className="info-value">
            #{matchState.rallyCount}
          </span>
        </div>
      </div>
    </div>
  );
}
