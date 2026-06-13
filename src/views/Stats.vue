<script setup>
import { computed } from 'vue'
import StatsChart from '../components/StatsChart.vue'
import { useTaskStore } from '../stores'

const taskStore = useTaskStore()

const colors = {
  todo: '#cdd8d2',
  doing: '#7fcaa6',
  done: '#42b883',
  low: '#cdd8d2',
  medium: '#7fcaa6',
  high: '#349268',
}

const percent = (value) => {
  if (!taskStore.tasks.length) return 0
  return Math.round((value / taskStore.tasks.length) * 100)
}

const statusData = computed(() => [
  { label: '待处理', value: taskStore.todoTasks.length, percent: percent(taskStore.todoTasks.length), color: colors.todo },
  { label: '进行中', value: taskStore.doingTasks.length, percent: percent(taskStore.doingTasks.length), color: colors.doing },
  { label: '已完成', value: taskStore.doneTasks.length, percent: percent(taskStore.doneTasks.length), color: colors.done },
])

const priorityData = computed(() => [
  { label: '低', value: taskStore.tasksByPriority.low.length, percent: percent(taskStore.tasksByPriority.low.length), color: colors.low },
  { label: '中', value: taskStore.tasksByPriority.medium.length, percent: percent(taskStore.tasksByPriority.medium.length), color: colors.medium },
  { label: '高', value: taskStore.tasksByPriority.high.length, percent: percent(taskStore.tasksByPriority.high.length), color: colors.high },
])

const tagData = computed(() => taskStore.allTags.map((tag, index) => {
  const value = taskStore.tasks.filter((task) => task.tags.includes(tag)).length
  return {
    label: tag,
    value,
    percent: percent(value),
    color: ['#42b883', '#6ec4a0', '#9bd6bd', '#bfe5d4'][index % 4],
  }
}))
</script>

<template>
  <main class="stats-page">
    <section class="toolbar">
      <div>
        <h1>任务统计</h1>
        <p>用 Pinia getters 汇总任务状态、优先级和标签分布。</p>
      </div>
    </section>

    <section class="metric-grid">
      <article><span>总任务数</span><strong>{{ taskStore.tasks.length }}</strong></article>
      <article><span>待处理</span><strong>{{ taskStore.todoTasks.length }}</strong></article>
      <article><span>进行中</span><strong>{{ taskStore.doingTasks.length }}</strong></article>
      <article><span>已完成</span><strong>{{ taskStore.doneTasks.length }}</strong></article>
      <article><span>今日完成</span><strong>{{ taskStore.todayCompletedCount }}</strong></article>
      <article><span>逾期任务</span><strong>{{ taskStore.overdueTasksCount }}</strong></article>
      <article><span>完成率</span><strong>{{ taskStore.completionRate }}%</strong></article>
    </section>

    <section class="charts-grid">
      <StatsChart title="任务状态分布" type="bar" :data="statusData" />
      <StatsChart title="优先级分布" type="bar" :data="priorityData" />
      <StatsChart title="标签分布" type="bar" :data="tagData" />
    </section>
  </main>
</template>
