import { describe, it, expect, beforeEach } from 'vitest';
import store from '../../src/store';

describe('Store', () => {
  let testStore: any;

  beforeEach(() => {
    testStore = store;
  });

  describe('Initial State', () => {
    it('should have empty initial state', () => {
      expect(testStore.state.horses).toEqual([]);
      expect(testStore.state.program).toEqual([]);
      expect(testStore.state.results).toEqual([]);
      expect(testStore.state.isRunning).toBe(false);
      expect(testStore.state.currentRoundIndex).toBe(0);
    });
  });

  describe('generateHorses action', () => {
    it('should generate 20 horses', async () => {
      await testStore.dispatch('generateHorses');
      expect(testStore.state.horses).toHaveLength(20);
    });

    it('should generate horses with unique IDs', async () => {
      await testStore.dispatch('generateHorses');
      const ids = testStore.state.horses.map((h: any) => h.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(20);
    });

    it('should generate horses with valid conditions', async () => {
      await testStore.dispatch('generateHorses');
      testStore.state.horses.forEach((horse: any) => {
        expect(horse.condition).toBeGreaterThanOrEqual(1);
        expect(horse.condition).toBeLessThanOrEqual(100);
      });
    });
  });

  describe('generateProgram action', () => {
    beforeEach(async () => {
      await testStore.dispatch('generateHorses');
    });

    it('should generate program with 6 rounds', async () => {
      await testStore.dispatch('generateProgram');
      expect(testStore.state.program).toHaveLength(6);
    });

    it('should select 10 horses per round', async () => {
      await testStore.dispatch('generateProgram');
      testStore.state.program.forEach((round: any) => {
        expect(round.horseIds).toHaveLength(10);
      });
    });
  });

  describe('setRunning mutation', () => {
    it('should set running state', () => {
      testStore.commit('setRunning', true);
      expect(testStore.state.isRunning).toBe(true);

      testStore.commit('setRunning', false);
      expect(testStore.state.isRunning).toBe(false);
    });
  });
});
