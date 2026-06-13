<script setup>
import { computed } from 'vue'

const props = defineProps({
  task: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['click', 'edit', 'delete', 'move'])

const priorityText = {
  low: '低',
  medium: '中',
  high: '高',
}

const statusOptions = [
  { label: '待处理', value: 'todo' },
  { label: '进行中', value: 'doing' },
  { label: '已完成', value: 'done' },
]

const deadlineText = computed(() => {
  if (!props.task.deadline) return '无截止时间'
  return new Date(props.task.deadline).toLocaleString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
})

const isOverdue = computed(() => (
  props.task.status !== 'done' && props.task.deadline && props.task.deadline < Date.now()
))
</script>

<template>
  <article
    class="task-card"
    :class="[`priority-${task.priority}`, { overdue: isOverdue }]"
    tabindex="0"
    @click="emit('click', task)"
    @keydown.enter="emit('click', task)"
  >
    <header>
      <h3>{{ task.title }}</h3>
      <span class="priority">{{ priorityText[task.priority] }}</span>
    </header>

    <p>{{ task.description || '暂无描述' }}</p>

    <div class="tags">
      <span v-for="tag in task.tags" :key="tag">{{ tag }}</span>
    </div>

    <footer>
      <time>{{ deadlineText }}</time>
      <strong v-if="isOverdue">已逾期</strong>
    </footer>

    <div class="card-actions" @click.stop>
      <select :value="task.status" @change="emit('move', task.id, $event.target.value)">
        <option v-for="item in statusOptions" :key="item.value" :value="item.value">
          {{ item.label }}
        </option>
      </select>
      <button type="button" @click="emit('edit', task)">编辑</button>
      <button type="button" class="danger" @click="emit('delete', task.id)">删除</button>
    </div>
  </article>
</template>
