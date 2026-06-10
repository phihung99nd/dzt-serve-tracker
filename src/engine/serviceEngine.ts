/**
 * Badminton Doubles Service Rotation Engine
 *
 * Implements official BWF doubles service rules:
 * 1. Even score → server on RIGHT court; Odd score → server on LEFT court.
 * 2. When the serving team wins a rally:
 *    - Same server serves again.
 *    - Serving team's players swap court sides.
 *    - Receiving team does NOT move.
 * 3. When the receiving team wins a rally:
 *    - Service transfers to the receiving team.
 *    - Nobody moves — all players stay where they are.
 *    - The player on the correct side (right if even score, left if odd) becomes server.
 * 4. Receiver is always the opponent diagonally opposite the server (same court side).
 */

import type {
  CourtSide,
  TeamId,
  TeamState,
  MatchState,
  MatchStateWithHistory,
  MatchSetup,
} from '../types';

// ─── Helpers ────────────────────────────────────────────────────────────────

/** Returns the court side the server must stand on given their team's score */
export function getServerSide(score: number): CourtSide {
  return score % 2 === 0 ? 'right' : 'left';
}

/** Returns the opposite court side */
export function oppositeSide(side: CourtSide): CourtSide {
  return side === 'left' ? 'right' : 'left';
}

/** Returns the other team id */
export function otherTeam(team: TeamId): TeamId {
  return team === 'A' ? 'B' : 'A';
}

/** Find index (0 or 1) of the player standing on a given side */
export function findPlayerIndexOnSide(
  team: TeamState,
  side: CourtSide
): 0 | 1 {
  return team.positions[0] === side ? 0 : 1;
}

/** Get a team from the match state by ID */
function getTeam(state: MatchState, id: TeamId): TeamState {
  return id === 'A' ? state.teamA : state.teamB;
}

/** Deep-clone a match state (excluding history for stack entries) */
function cloneState(state: MatchState): MatchState {
  return {
    teamA: {
      ...state.teamA,
      players: [...state.teamA.players] as [typeof state.teamA.players[0], typeof state.teamA.players[1]],
      positions: [...state.teamA.positions] as [CourtSide, CourtSide],
    },
    teamB: {
      ...state.teamB,
      players: [...state.teamB.players] as [typeof state.teamB.players[0], typeof state.teamB.players[1]],
      positions: [...state.teamB.positions] as [CourtSide, CourtSide],
    },
    servingTeam: state.servingTeam,
    serverId: state.serverId,
    receiverId: state.receiverId,
    rallyCount: state.rallyCount,
    gameOver: state.gameOver,
    winner: state.winner,
  };
}

/**
 * Determine the receiver — the opponent standing on the same court side as the server
 * (which means diagonally opposite across the net).
 */
export function determineReceiver(
  servingTeam: TeamId,
  serverId: string,
  state: MatchState
): string {
  const sTeam = getTeam(state, servingTeam);
  const rTeam = getTeam(state, otherTeam(servingTeam));

  // Find server's court side
  const serverIdx = sTeam.players[0].id === serverId ? 0 : 1;
  const serverSide = sTeam.positions[serverIdx];

  // Receiver is the opponent on the SAME side (diagonal across net)
  const receiverIdx = findPlayerIndexOnSide(rTeam, serverSide);
  return rTeam.players[receiverIdx].id;
}

// ─── Core Functions ─────────────────────────────────────────────────────────

const WINNING_SCORE = 21;
const MAX_SCORE = 30;

function checkGameOver(scoreA: number, scoreB: number): { gameOver: boolean; winner: TeamId | null } {
  // At 29-29, first to 30 wins
  if (scoreA >= MAX_SCORE) return { gameOver: true, winner: 'A' };
  if (scoreB >= MAX_SCORE) return { gameOver: true, winner: 'B' };

  // Normal win: reach 21 with 2+ lead
  if (scoreA >= WINNING_SCORE && scoreA - scoreB >= 2) return { gameOver: true, winner: 'A' };
  if (scoreB >= WINNING_SCORE && scoreB - scoreA >= 2) return { gameOver: true, winner: 'B' };

  // At deuce (20-20+), need 2-point lead until 29-29
  return { gameOver: false, winner: null };
}

/** Create the initial match state from setup data */
export function createInitialState(setup: MatchSetup): MatchStateWithHistory {
  const teamA: TeamState = {
    name: setup.teamAName,
    score: 0,
    players: [
      { id: 'a1', name: setup.teamAPlayer1Name, team: 'A' },
      { id: 'a2', name: setup.teamAPlayer2Name, team: 'A' },
    ],
    positions: [setup.teamAPlayer1Position, setup.teamAPlayer2Position],
  };

  const teamB: TeamState = {
    name: setup.teamBName,
    score: 0,
    players: [
      { id: 'b1', name: setup.teamBPlayer1Name, team: 'B' },
      { id: 'b2', name: setup.teamBPlayer2Name, team: 'B' },
    ],
    positions: [setup.teamBPlayer1Position, setup.teamBPlayer2Position],
  };

  // First server: Team A player on the right side (score 0 = even → right)
  const firstServerIdx = findPlayerIndexOnSide(teamA, 'right');
  const serverId = teamA.players[firstServerIdx].id;

  // Receiver: Team B player on the right side (diagonal from server)
  const receiverIdx = findPlayerIndexOnSide(teamB, 'right');
  const receiverId = teamB.players[receiverIdx].id;

  return {
    teamA,
    teamB,
    servingTeam: 'A',
    serverId,
    receiverId,
    rallyCount: 0,
    gameOver: false,
    winner: null,
    history: [],
  };
}

/** Process a rally win and return the new match state */
export function scorePoint(
  current: MatchStateWithHistory,
  scoringTeam: TeamId
): MatchStateWithHistory {
  if (current.gameOver) return current;

  // Save snapshot for undo (without history to avoid deep nesting)
  const snapshot = cloneState(current);
  const newHistory = [...current.history, snapshot];

  // Clone current state to mutate
  const next = cloneState(current);
  next.rallyCount = current.rallyCount + 1;

  // Increment score
  if (scoringTeam === 'A') {
    next.teamA.score += 1;
  } else {
    next.teamB.score += 1;
  }

  // Check game over
  const { gameOver, winner } = checkGameOver(next.teamA.score, next.teamB.score);
  next.gameOver = gameOver;
  next.winner = winner;

  if (scoringTeam === current.servingTeam) {
    // ─── SERVING TEAM WON THE RALLY ───
    // Same server continues. Serving team swaps positions.
    const sTeam = scoringTeam === 'A' ? next.teamA : next.teamB;
    sTeam.positions = [
      oppositeSide(sTeam.positions[0]),
      oppositeSide(sTeam.positions[1]),
    ];
    // Receiving team stays put.
    next.servingTeam = current.servingTeam;
    next.serverId = current.serverId;
  } else {
    // ─── RECEIVING TEAM WON THE RALLY ───
    // Service transfers. Nobody moves.
    next.servingTeam = scoringTeam;

    // The new server is the player on the correct side based on their team's new score
    const newServingTeam = scoringTeam === 'A' ? next.teamA : next.teamB;
    const requiredSide = getServerSide(newServingTeam.score);
    const newServerIdx = findPlayerIndexOnSide(newServingTeam, requiredSide);
    next.serverId = newServingTeam.players[newServerIdx].id;
  }

  // Determine the new receiver
  next.receiverId = determineReceiver(next.servingTeam, next.serverId, next);

  return {
    ...next,
    history: newHistory,
  };
}

/** Undo the last rally */
export function undoLastRally(
  current: MatchStateWithHistory
): MatchStateWithHistory | null {
  if (current.history.length === 0) return null;

  const newHistory = [...current.history];
  const previousState = newHistory.pop()!;

  return {
    ...previousState,
    history: newHistory,
  };
}
