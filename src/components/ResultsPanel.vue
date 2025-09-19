<script setup lang="ts">
import { computed } from 'vue';
import store from '../store';

const results = computed(() => store.state.results);
const program = computed(() => store.state.program);
const horses = computed(() => store.state.horses);

function horseName(id: number): string {
  return horses.value.find((h) => h.id === id)?.name ?? `Horse ${id}`;
}

function distanceOf(round: number): number | undefined {
  return program.value.find((p) => p.round === round)?.distance;
}
</script>

<template>
  <section class="panel">
    <header class="title">Results</header>
    <div class="table">
      <div class="thead">
        <div>Position</div>
        <div>Name</div>
      </div>
      <div class="body" tabindex="0">
        <div v-if="!results.length" class="empty">No results yet</div>
        <div v-for="r in results" :key="r.round" class="group">
          <div class="group-title">
            {{ r.round }}ST Lap - {{ distanceOf(r.round) }}m
          </div>
          <div v-for="(id, idx) in r.positions" :key="id" class="row">
            <div class="cell">{{ idx + 1 }}</div>
            <div class="cell">{{ horseName(id) }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.panel {
  background: #fff3f3;
  color: #4b1d1d;
  border-radius: 6px;
  border: 1px solid #f0b8b8;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.title {
  background: #ff6b6b;
  color: #fff;
  font-weight: 700;
  padding: 8px 10px;
}
.table {
  display: flex;
  flex-direction: column;
}
.thead {
  display: grid;
  grid-template-columns: 90px 1fr;
  background: #ffe0e0;
  padding: 6px 10px;
  font-weight: 600;
}
.body {
  max-height: 520px;
  overflow: auto;
}
.group-title {
  background: #ffd6bf;
  color: #9b4c2b;
  padding: 6px 10px;
  font-weight: 700;
  border-top: 1px solid #f1b28c;
}
.row {
  display: grid;
  grid-template-columns: 90px 1fr;
  gap: 8px;
  padding: 6px 10px;
  border-bottom: 1px dashed #f2c6c6;
}
.cell {
  font-size: 12px;
}
.empty {
  padding: 10px;
  color: #7a4949;
}
</style>
