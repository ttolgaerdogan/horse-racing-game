<script setup lang="ts">
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const horses = computed(() => store.state.horses);

function getColorValue(colorName: string): string {
  const colorMap: { [key: string]: string } = {
    Red: '#ff0000',
    Blue: '#0000ff',
    Green: '#008000',
    Yellow: '#ffff00',
    Orange: '#ffa500',
    Purple: '#800080',
    Pink: '#ffc0cb',
    Cyan: '#00ffff',
    Magenta: '#ff00ff',
    Lime: '#00ff00',
    Brown: '#a52a2a',
    Gray: '#808080',
    Black: '#000000',
    White: '#ffffff',
    Navy: '#000080',
    Teal: '#008080',
    Maroon: '#800000',
    Olive: '#808000',
    Silver: '#c0c0c0',
    Gold: '#ffd700',
  };
  return colorMap[colorName] || '#000000';
}
</script>

<template>
  <aside class="list">
    <header class="header">Horse List (1 - 20)</header>
    <div class="table-container">
      <div class="table-header">
        <span class="cell name">Name</span>
        <span class="cell cond">Condition</span>
        <span class="cell color">Color</span>
      </div>
      <ul class="rows">
        <li v-for="h in horses" :key="h.id" class="row">
          <span class="cell name">
            <span class="dot" :style="{ background: getColorValue(h.color) }" />
            {{ h.name }}
          </span>
          <span class="cell cond">{{ h.condition }}</span>
          <span class="cell color">{{ h.color }}</span>
        </li>
      </ul>
    </div>
  </aside>
</template>

<style scoped>
.list {
  display: flex;
  flex-direction: column;
  background: #efefef;
  color: #222;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #c9c9c9;
}
.table-container {
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
}
.header {
  background: #f2d661;
  color: #222;
  padding: 8px 10px;
  font-weight: 700;
  border-bottom: 1px solid #c9c9c9;
}
.table-header {
  display: grid;
  grid-template-columns: 1fr 60px 100px;
  gap: 8px;
  padding: 6px 10px;
  background: #e0e0e0;
  font-weight: 700;
  font-size: 12px;
  border-bottom: 1px solid #c9c9c9;
  align-items: center;
  flex-shrink: 0;
}
.rows {
  list-style: none;
  margin: 0;
  padding: 0;
  flex: 1;
  overflow: auto;
}
.row {
  display: grid;
  grid-template-columns: 1fr 60px 100px;
  gap: 8px;
  padding: 6px 8px;
  border-bottom: 1px dashed #d5d5d5;
  align-items: center;
  background: #fff;
}
.row:nth-child(2n) {
  background: #f8f8f8;
}
.cell {
  font-size: 12px;
}
.name {
  display: flex;
  align-items: center;
  gap: 8px;
}
.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.2);
}
.cond {
  text-align: center;
}
.color {
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
}
.color {
  font-size: 10px;
  word-break: keep-all;
}
</style>
