<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, watch } from 'vue';
import store from '../store';
import type { Horse } from '../store';
const program = computed(() => store.state.program);
const horses = computed(() => store.state.horses);
const isRunning = computed(() => store.state.isRunning);

const currentIndex = computed(() => store.state.currentRoundIndex);
const current = computed(() => program.value[currentIndex.value]);

function horseName(id: number) {
  return (
    (horses.value as Horse[]).find((h: Horse) => h.id === id)?.name ?? `#${id}`
  );
}

type LaneState = {
  horseId: number;
  progress: number;
  speed: number;
  finishedAt: number | null;
};
const lanes = reactive<LaneState[]>([]);
let rafId: number | null = null;
let lastTs = 0;

function initLanes() {
  lanes.splice(0, lanes.length);
  const ids = current.value?.horseIds || [];
  ids.forEach((id: number) => {
    const cond =
      (horses.value as Horse[]).find((h: Horse) => h.id === id)?.condition ??
      50;
    const base = 0.12 + cond / 1000;
    const jitter = Math.random() * 0.06 - 0.03;
    lanes.push({
      horseId: id,
      progress: 0,
      speed: Math.max(0.08, base + jitter),
      finishedAt: null,
    });
  });
  lastTs = 0;
}

function tick(ts: number) {
  if (!lastTs) lastTs = ts;
  const dt = ts - lastTs;
  lastTs = ts;

  let finishedCount = 0;
  lanes.forEach((l) => {
    if (l.progress >= 1) {
      finishedCount += 1;
      return;
    }

    const prev = l.progress;
    l.progress = Math.min(1, l.progress + (l.speed * dt) / 1000);
    if (l.progress >= 1 && prev < 1) {
      l.finishedAt = ts;
    }
    if (l.progress >= 1) finishedCount += 1;
  });

  if (finishedCount === lanes.length && lanes.length) {
    const ordered = [...lanes]
      .map((l) => l)
      .sort((a, b) => {
        if (a.finishedAt != null && b.finishedAt != null) {
          return a.finishedAt - b.finishedAt;
        }
        if (a.finishedAt != null) return -1;
        if (b.finishedAt != null) return 1;

        return b.progress - a.progress;
      })
      .map((l) => l.horseId);
    store.commit('pushResult', {
      round: currentIndex.value + 1,
      positions: ordered,
    });
    cancelLoop();

    if (currentIndex.value < program.value.length - 1) {
      store.commit('nextRound');
      if (isRunning.value) startLoop();
    } else {
      store.commit('setRunning', false);
    }
    return;
  }

  rafId = requestAnimationFrame(tick);
}

function startLoop() {
  if (rafId != null) return;
  rafId = requestAnimationFrame(tick);
}

function cancelLoop() {
  if (rafId != null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

watch(
  () => currentIndex.value,
  () => {
    initLanes();
    if (isRunning.value) startLoop();
  },
  { immediate: true }
);

watch(
  () => current.value?.horseIds,
  () => {
    initLanes();
    if (isRunning.value) startLoop();
  },
  { immediate: true }
);

watch(
  () => isRunning.value,
  (running) => {
    if (running) startLoop();
    else cancelLoop();
  },
  { immediate: true }
);

onMounted(() => {
  initLanes();
  if (isRunning.value) startLoop();
});

onUnmounted(() => {
  cancelLoop();
});
</script>

<template>
  <section class="track">
    <div class="lanes">
      <div v-for="(l, idx) in lanes" :key="l.horseId" class="lane">
        <div class="lane-index">{{ idx + 1 }}</div>
        <div class="lane-body">
          <div
            class="horse"
            :title="horseName(l.horseId)"
            :style="{ left: `${Math.min(95, 2 + l.progress * 93)}%` }"
          />
        </div>
      </div>
    </div>
    <div class="finish-line"></div>
    <footer class="meta">
      <span v-if="current" class="lap-info"
        >{{ currentIndex + 1 }}. Lap {{ current.distance }}m</span
      >
      <span class="finish">FINISH</span>
    </footer>
  </section>
</template>

<style scoped>
.track {
  display: flex;
  flex-direction: column;
  background: #d8d8d8;
  border: 2px solid #b24e42;
  border-radius: 6px;
  overflow: hidden;
  position: relative;
}
.lanes {
  padding: 10px 0 0 0;
}
.lane {
  display: grid;
  grid-template-columns: 40px 1fr;
  align-items: center;
  height: 48px;
}
.lane + .lane .lane-body {
  border-top: 2px dotted rgba(0, 0, 0, 0.25);
}
.lane-index {
  background: #2f6a33;
  color: #fff;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}
.lane-body {
  position: relative;
  background: #dcdcdc;
  height: 100%;
}
.horse {
  position: absolute;
  top: 10px;
  width: 44px;
  height: 30px;
  background: url('/horse.svg') no-repeat center/contain;
}
.finish-line {
  position: absolute;
  right: 40px;
  top: 0;
  bottom: 39.5px;
  width: 2px;
  background: #ff0000;
  z-index: 10;
  box-shadow: 0 0 4px rgba(255, 0, 0, 0.5);
}

.meta {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 10px;
  color: #b24e42;
  font-weight: 700;
}

.lap-info {
  flex: 1;
  text-align: center;
}

.finish {
  text-transform: uppercase;
}
</style>
