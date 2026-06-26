import type { Translations } from './types';

export const en: Translations = {
  app: {
    title: 'Serve Tracker',
  },
  header: {
    ariaToggleTheme: 'Toggle dark mode',
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
    ariaSwitchLanguage: 'Switch language',
  },
  setup: {
    title: 'New Doubles Match',
    subtitle: 'Set up your teams and starting positions',
    teamA: 'Team A',
    teamB: 'Team B',
    teamNameOptional: 'Team Name (optional)',
    player1: 'Player 1',
    player2: 'Player 2',
    position: 'Position',
    playerNamePlaceholder: 'Player name',
    startMatch: 'Start Match',
    errorFillPlayers: 'Please fill in all player names.',
  },
  scoreboard: {
    serving: 'Serving',
    score: 'Score',
    wins: 'Wins!',
    finalScore: 'Final Score',
  },
  controls: {
    point: '+1 Point',
    undo: 'Undo',
    reset: 'Reset',
    newMatch: 'New Match',
  },
  infoPanel: {
    server: 'Server',
    receiver: 'Receiver',
    serviceSide: 'Service Side',
    rally: 'Rally',
    left: 'Left',
    right: 'Right',
  },
  court: {
    net: 'NET',
    server: 'Server',
    receiver: 'Receiver',
    aRightBLeft: "A's Right / B's Left",
    aLeftBRight: "A's Left / B's Right",
  },
};
