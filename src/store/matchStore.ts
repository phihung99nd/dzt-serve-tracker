import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEFAULT_LANGUAGE, type Language } from '../i18n/types';
import type { MatchPhase, MatchSetup, MatchStateWithHistory } from '../types';
import { createInitialState, scorePoint, undoLastRally } from '../engine/serviceEngine';

interface MatchStore {
  phase: MatchPhase;
  matchState: MatchStateWithHistory | null;
  darkMode: boolean;
  language: Language;

  startMatch: (setup: MatchSetup) => void;
  scorePointForTeam: (team: 'A' | 'B') => void;
  undo: () => void;
  resetMatch: () => void;
  newMatch: () => void;
  toggleDarkMode: () => void;
  setLanguage: (language: Language) => void;
}

export const useMatchStore = create<MatchStore>()(
  persist(
    (set, get) => ({
      phase: 'setup',
      matchState: null,
      darkMode: window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false,
      language: DEFAULT_LANGUAGE,

      startMatch: (setup: MatchSetup) => {
        const initialState = createInitialState(setup);
        set({ phase: 'playing', matchState: initialState });
      },

      scorePointForTeam: (team: 'A' | 'B') => {
        const { matchState } = get();
        if (!matchState || matchState.gameOver) return;

        const newState = scorePoint(matchState, team);
        set({
          matchState: newState,
          phase: newState.gameOver ? 'finished' : 'playing',
        });
      },

      undo: () => {
        const { matchState } = get();
        if (!matchState) return;

        const previousState = undoLastRally(matchState);
        if (previousState) {
          set({ matchState: previousState, phase: 'playing' });
        }
      },

      resetMatch: () => {
        const { matchState } = get();
        if (!matchState || matchState.history.length === 0) return;

        // Go back to the very first state
        const firstState = matchState.history[0];
        set({
          matchState: { ...firstState, history: [] },
          phase: 'playing',
        });
      },

      newMatch: () => {
        set({ phase: 'setup', matchState: null });
      },

      toggleDarkMode: () => {
        set({ darkMode: !get().darkMode });
      },

      setLanguage: (language: Language) => {
        set({ language });
      },
    }),
    {
      name: 'dzt-serve-tracker',
      partialize: (state) => ({
        phase: state.phase,
        matchState: state.matchState,
        darkMode: state.darkMode,
        language: state.language,
      }),
    }
  )
);
