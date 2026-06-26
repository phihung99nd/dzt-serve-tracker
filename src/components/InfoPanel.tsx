import { useTranslation } from '../i18n';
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
  const { t } = useTranslation();
  const servingTeam = matchState.servingTeam === 'A' ? matchState.teamA : matchState.teamB;
  const serverName = findPlayerName(matchState, matchState.serverId);
  const receiverName = findPlayerName(matchState, matchState.receiverId);
  const serviceSide = getServerSide(servingTeam.score);
  const serviceSideLabel = serviceSide === 'right' ? t.infoPanel.right : t.infoPanel.left;

  return (
    <div className="info-panel">
      <div className="info-grid">
        <div className="info-item">
          <span className="info-label">{t.infoPanel.server}</span>
          <span className="info-value">
            <span className="emoji">🏸</span> {serverName}
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">{t.infoPanel.receiver}</span>
          <span className="info-value">
            <span className="emoji">🎯</span> {receiverName}
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">{t.infoPanel.serviceSide}</span>
          <span className="info-value">
            {serviceSide === 'right' ? '➡️' : '⬅️'} {serviceSideLabel}
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">{t.infoPanel.rally}</span>
          <span className="info-value">
            #{matchState.rallyCount}
          </span>
        </div>
      </div>
    </div>
  );
}
