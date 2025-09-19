<script setup lang="ts">
import { computed, onMounted } from 'vue';
import store from './store';
import HorseList from './components/HorseList.vue';
import RaceTrack from './components/RaceTrack.vue';
import ProgramPanel from './components/ProgramPanel.vue';
import ResultsPanel from './components/ResultsPanel.vue';

const isRunning = computed(() => store.state.isRunning);

function onGenerate() {
  store.dispatch('generateHorses');
  store.dispatch('generateProgram');
}

function onStartPause() {
  store.commit('setRunning', !isRunning.value);
}

onMounted(() => {
  if (!store.state.horses.length) onGenerate();
});
</script>

<template>
  <main class="container">
    <header class="toolbar">
      <div class="brand">Horse Racing</div>
      <div class="actions">
        <button class="btn" @click="onGenerate">GENERATE PROGRAM</button>
        <button class="btn" @click="onStartPause">
          {{ isRunning ? 'PAUSE' : 'START' }} / PAUSE
        </button>
      </div>
    </header>
    <section class="layout">
      <div class="left">
        <HorseList />
      </div>
      <div class="center">
        <RaceTrack />
      </div>
      <div class="right">
        <ProgramPanel />
        <ResultsPanel />
      </div>
    </section>
  </main>
</template>

<style scoped>
.container {
  width: 100%;
  margin: 0 auto;
  padding: 16px;
  min-height: 100vh;
  box-sizing: border-box;
}
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  background: #e97f71;
  border: 1px solid #c75c4e;
  border-radius: 6px;
  padding: 10px;
}
.brand {
  font-weight: 800;
  color: #2a2a2a;
}
.actions {
  display: flex;
  gap: 8px;
}
.btn {
  background: #fff;
  color: #333;
  border: 1px solid #c2c2c2;
}

.layout {
  display: grid;
  grid-template-columns: 280px 1fr 520px;
  gap: 12px;
  align-items: stretch;
}
.left,
.center,
.right {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.center {
  min-height: 640px;
}
.right {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
</style>
