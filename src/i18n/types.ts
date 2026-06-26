export type Language = 'vi' | 'en';

export const DEFAULT_LANGUAGE: Language = 'vi';

export interface Translations {
  app: {
    title: string;
  };
  header: {
    ariaToggleTheme: string;
    switchToLight: string;
    switchToDark: string;
    ariaSwitchLanguage: string;
  };
  setup: {
    title: string;
    subtitle: string;
    teamA: string;
    teamB: string;
    teamNameOptional: string;
    player1: string;
    player2: string;
    position: string;
    playerNamePlaceholder: string;
    startMatch: string;
    errorFillPlayers: string;
  };
  scoreboard: {
    serving: string;
    score: string;
    wins: string;
    finalScore: string;
  };
  controls: {
    point: string;
    undo: string;
    reset: string;
    newMatch: string;
  };
  infoPanel: {
    server: string;
    receiver: string;
    serviceSide: string;
    rally: string;
    left: string;
    right: string;
  };
  court: {
    net: string;
    server: string;
    receiver: string;
    aRightBLeft: string;
    aLeftBRight: string;
  };
}
