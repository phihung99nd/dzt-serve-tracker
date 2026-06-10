export type CourtSide = 'left' | 'right';
export type TeamId = 'A' | 'B';

export interface Player {
  id: string;
  name: string;
  team: TeamId;
}

export interface TeamState {
  name: string;
  score: number;
  /** players[0] = player 1, players[1] = player 2 — order never changes */
  players: [Player, Player];
  /** positions[i] = court side of players[i] */
  positions: [CourtSide, CourtSide];
}

/**
 * Snapshot of the entire match at a given point in time.
 * `history` is excluded when stored inside the history stack to avoid deep nesting.
 */
export interface MatchState {
  teamA: TeamState;
  teamB: TeamState;
  servingTeam: TeamId;
  serverId: string;
  receiverId: string;
  rallyCount: number;
  gameOver: boolean;
  winner: TeamId | null;
}

/** A MatchState with its history stack for undo support */
export interface MatchStateWithHistory extends MatchState {
  history: MatchState[];
}

export interface MatchSetup {
  teamAName: string;
  teamBName: string;
  teamAPlayer1Name: string;
  teamAPlayer2Name: string;
  teamBPlayer1Name: string;
  teamBPlayer2Name: string;
  teamAPlayer1Position: CourtSide;
  teamAPlayer2Position: CourtSide;
  teamBPlayer1Position: CourtSide;
  teamBPlayer2Position: CourtSide;
}

export type MatchPhase = 'setup' | 'playing' | 'finished';
