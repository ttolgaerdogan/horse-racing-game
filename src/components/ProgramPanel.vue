<script setup lang="ts">
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const program = computed(() => store.state.program);
const currentIndex = computed(() => store.state.currentRoundIndex);
</script>

<template>
  <section class="panel">
    <header class="title">Program</header>
    <div class="table" v-if="program.length">
      <div class="thead">
        <div>Position</div>
        <div>Name</div>
      </div>
      <div class="body" tabindex="0">
        <div v-for="p in program" :key="p.round" class="group">
          <div class="group-title">
            {{ p.round }}ST Lap - {{ p.distance }}m
            <span v-if="p.round - 1 === currentIndex" class="tag">Current</span>
            <span v-else-if="p.round - 1 < currentIndex" class="tag done"
              >Done</span
            >
          </div>
          <div v-for="(id, idx) in p.horseIds" :key="id" class="row">
            <div class="cell">{{ idx + 1 }}</div>
            <div class="cell">Horse {{ id }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.panel {
  background: #e7f2ff;
  color: #1a3350;
  border-radius: 6px;
  border: 1px solid #9bc2ff;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.title {
  background: #2f8cff;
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
  background: #d3e6ff;
  padding: 6px 10px;
  font-weight: 600;
}
.body {
  max-height: 520px;
  overflow: auto;
}
.group-title {
  background: #ffead6;
  color: #9b4c2b;
  padding: 6px 10px;
  font-weight: 700;
  border-top: 1px solid #f3c8a7;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.tag {
  background: #2f8cff;
  color: #fff;
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 10px;
}
.tag.done {
  background: #66bb6a;
}
.row {
  display: grid;
  grid-template-columns: 90px 1fr;
  gap: 8px;
  padding: 6px 10px;
  border-bottom: 1px dashed #c7dcff;
}
.cell {
  font-size: 12px;
}
</style>
