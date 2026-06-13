<script setup>
import TaskCard from './TaskCard.vue'

defineProps({
  title: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    required: true,
  },
  tasks: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['add-task', 'task-click', 'edit-task', 'delete-task', 'move-task'])
</script>

<template>
  <section class="task-column">
    <header class="column-header">
      <div>
        <h2>{{ title }}</h2>
        <span>{{ tasks.length }} 个任务</span>
      </div>
      <button type="button" title="快速添加" @click="emit('add-task', status)">+</button>
    </header>

    <div class="task-list">
      <TaskCard
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @click="emit('task-click', $event)"
        @edit="emit('edit-task', $event)"
        @delete="emit('delete-task', $event)"
        @move="(id, status) => emit('move-task', id, status)"
      />
      <p v-if="!tasks.length" class="empty-state">这一列暂时没有任务</p>
    </div>
  </section>
</template>
