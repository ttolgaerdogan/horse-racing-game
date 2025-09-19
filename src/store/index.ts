import type { Store as VuexStore } from 'vuex';
import { createStore } from 'vuex';

export interface Horse {
  id: number;
  name: string;
  color: string;
  condition: number;
}

export interface RoundSpec {
  meters: number;
}

export interface RaceProgramItem {
  round: number;
  distance: number;
  horseIds: number[];
}

export interface RaceResultItem {
  round: number;
  positions: number[]; // ordered horseIds by finish order
}

export interface RootState {
  horses: Horse[];
  program: RaceProgramItem[];
  results: RaceResultItem[];
  isRunning: boolean;
  currentRoundIndex: number;
}

const ROUND_SEQUENCE: RoundSpec[] = [
  { meters: 1200 },
  { meters: 1400 },
  { meters: 1600 },
  { meters: 1800 },
  { meters: 2000 },
  { meters: 2200 },
];

function generateUniqueColors(count: number): string[] {
  const colorNames = [
    'Red',
    'Blue',
    'Green',
    'Yellow',
    'Orange',
    'Purple',
    'Pink',
    'Cyan',
    'Magenta',
    'Lime',
    'Brown',
    'Gray',
    'Black',
    'White',
    'Navy',
    'Teal',
    'Maroon',
    'Olive',
    'Silver',
    'Gold',
  ];
  return colorNames.slice(0, count);
}

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const store = createStore<RootState>({
  state: (): RootState => ({
    horses: [],
    program: [],
    results: [],
    isRunning: false,
    currentRoundIndex: 0,
  }),
  getters: {
    roundSequence: () => () => ROUND_SEQUENCE,
    selectedRound: (state: RootState) => () =>
      state.program[state.currentRoundIndex],
  },
  mutations: {
    setHorses(state: RootState, horses: Horse[]) {
      state.horses = horses;
    },
    setProgram(state: RootState, program: RaceProgramItem[]) {
      state.program = program;
      state.currentRoundIndex = 0;
      state.results = [];
    },
    pushResult(state: RootState, result: RaceResultItem) {
      state.results.push(result);
    },
    setRunning(state: RootState, running: boolean) {
      state.isRunning = running;
    },
    nextRound(state: RootState) {
      state.currentRoundIndex += 1;
    },
    resetRace(state: RootState) {
      state.results = [];
      state.currentRoundIndex = 0;
      state.isRunning = false;
    },
  },
  actions: {
    generateHorses({ commit }: { commit: (t: string, p?: unknown) => void }) {
      const total = 20;
      const colors = generateUniqueColors(total);
      const horses: Horse[] = Array.from({ length: total }).map(
        (_, i): Horse => ({
          id: i + 1,
          name: `Horse ${i + 1}`,
          color: colors[i] as string,
          condition: getRandomInt(1, 100),
        })
      );
      commit('setHorses', horses);
    },
    generateProgram({
      state,
      commit,
    }: {
      state: RootState;
      commit: (t: string, p?: unknown) => void;
    }) {
      const horses = state.horses;
      const program: RaceProgramItem[] = ROUND_SEQUENCE.map((round, idx) => {
        const shuffled = [...horses].sort(() => Math.random() - 0.5);
        const selected = shuffled.slice(0, 10).map((h) => h.id);
        return {
          round: idx + 1,
          distance: round.meters,
          horseIds: selected,
        };
      });
      commit('setProgram', program);
    },
  },
});

export type Store = VuexStore<RootState>;

export default store;
