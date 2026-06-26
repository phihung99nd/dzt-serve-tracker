import { useTranslation } from '../i18n';
import type { MatchStateWithHistory, TeamState } from '../types';
import './CourtView.css';

interface CourtViewProps {
  matchState: MatchStateWithHistory;
}

function PlayerBadge({
  name,
  isServer,
  isReceiver,
  serverLabel,
  receiverLabel,
}: {
  name: string;
  isServer: boolean;
  isReceiver: boolean;
  serverLabel: string;
  receiverLabel: string;
}) {
  const classes = [
    'player-badge',
    isServer ? 'is-server' : '',
    isReceiver ? 'is-receiver' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      <span className="player-name">{name}</span>
      {isServer && <span className="player-role server">🏸 {serverLabel}</span>}
      {isReceiver && <span className="player-role receiver">{receiverLabel}</span>}
    </div>
  );
}

function getPlayersOnSide(team: TeamState, side: 'left' | 'right') {
  const idx = team.positions[0] === side ? 0 : 1;
  return team.players[idx];
}

export function CourtView({ matchState }: CourtViewProps) {
  const { t } = useTranslation();
  const { teamA, teamB, serverId, receiverId } = matchState;

  const aLeft = getPlayersOnSide(teamA, 'left');
  const aRight = getPlayersOnSide(teamA, 'right');
  const bLeft = getPlayersOnSide(teamB, 'left');
  const bRight = getPlayersOnSide(teamB, 'right');

  const badgeProps = {
    serverLabel: t.court.server,
    receiverLabel: t.court.receiver,
  };

  return (
    <div className="court-container">
      <div className="court">
        <span className="court-team-label court-team-label-top">{teamA.name}</span>
        <div className="court-half court-half-top">
          <div className="court-cell">
            <PlayerBadge
              name={aRight.name}
              isServer={aRight.id === serverId}
              isReceiver={aRight.id === receiverId}
              {...badgeProps}
            />
          </div>
          <div className="court-cell">
            <PlayerBadge
              name={aLeft.name}
              isServer={aLeft.id === serverId}
              isReceiver={aLeft.id === receiverId}
              {...badgeProps}
            />
          </div>
        </div>

        <div className="court-net">
          <span className="court-net-label">{t.court.net}</span>
        </div>

        <div className="court-half court-half-bottom">
          <div className="court-cell">
            <PlayerBadge
              name={bLeft.name}
              isServer={bLeft.id === serverId}
              isReceiver={bLeft.id === receiverId}
              {...badgeProps}
            />
          </div>
          <div className="court-cell">
            <PlayerBadge
              name={bRight.name}
              isServer={bRight.id === serverId}
              isReceiver={bRight.id === receiverId}
              {...badgeProps}
            />
          </div>
        </div>
        <span className="court-team-label court-team-label-bottom">{teamB.name}</span>
      </div>

      <div className="court-side-labels">
        <span className="court-side-label">{t.court.aRightBLeft}</span>
        <span className="court-side-label">{t.court.aLeftBRight}</span>
      </div>
    </div>
  );
}
