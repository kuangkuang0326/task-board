<script setup>
defineProps({
  type: {
    type: String,
    default: 'bar',
  },
  data: {
    type: Array,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <section class="stats-chart">
    <h2>{{ title }}</h2>
    <div v-if="type === 'bar'" class="bar-chart">
      <div v-for="item in data" :key="item.label" class="bar-row">
        <span>{{ item.label }}</span>
        <div class="bar-track">
          <i :style="{ width: `${Math.max(item.percent, 4)}%`, background: item.color }"></i>
        </div>
        <strong>{{ item.value }}</strong>
      </div>
    </div>
    <div v-else class="pie-chart">
      <div
        class="pie"
        :style="{ background: `conic-gradient(${data.map((item) => `${item.color} 0 ${item.percent}%`).join(', ')})` }"
      ></div>
      <div class="legend">
        <span v-for="item in data" :key="item.label">
          <i :style="{ background: item.color }"></i>{{ item.label }} {{ item.value }}
        </span>
      </div>
    </div>
  </section>
</template>
