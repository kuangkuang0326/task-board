<script setup>
import { computed, reactive, watch } from 'vue'

const props = defineProps({
  task: {
    type: Object,
    default: null,
  },
  mode: {
    type: String,
    default: 'create',
  },
})

const emit = defineEmits(['submit', 'cancel'])

const defaultForm = () => ({
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  tagsText: '',
  deadlineText: '',
})

const form = reactive(defaultForm())
const error = reactive({ message: '' })

const submitText = computed(() => (props.mode === 'edit' ? '保存修改' : '添加任务'))

watch(
  () => props.task,
  (task) => {
    Object.assign(form, defaultForm())
    if (!task) return
    form.title = task.title
    form.description = task.description
    form.status = task.status
    form.priority = task.priority
    form.tagsText = task.tags.join('，')
    form.deadlineText = task.deadline ? new Date(task.deadline).toISOString().slice(0, 16) : ''
  },
  { immediate: true },
)

const handleSubmit = () => {
  error.message = ''
  const title = form.title.trim()
  const deadline = form.deadlineText ? new Date(form.deadlineText).getTime() : 0

  if (!title || title.length > 50) {
    error.message = '标题必须为 1-50 个字符'
    return
  }

  if (!form.deadlineText || Number.isNaN(deadline)) {
    error.message = '请选择有效的截止时间'
    return
  }

  if (props.mode === 'create' && deadline && deadline <= Date.now()) {
    error.message = '新任务截止时间必须晚于当前时间'
    return
  }

  emit('submit', {
    title,
    description: form.description.trim(),
    status: form.status,
    priority: form.priority,
    tags: form.tagsText.split(/[，,\s]+/).map((tag) => tag.trim()).filter(Boolean),
    deadline,
  })
}
</script>

<template>
  <form class="task-form" @submit.prevent="handleSubmit">
    <label>
      任务标题
      <input v-model="form.title" maxlength="50" placeholder="例如：完成 Web 实验报告" required>
    </label>

    <label>
      任务描述
      <textarea v-model="form.description" rows="4" placeholder="补充任务细节"></textarea>
    </label>

    <div class="form-grid">
      <label>
        状态
        <select v-model="form.status">
          <option value="todo">待处理</option>
          <option value="doing">进行中</option>
          <option value="done">已完成</option>
        </select>
      </label>

      <label>
        优先级
        <select v-model="form.priority">
          <option value="low">低</option>
          <option value="medium">中</option>
          <option value="high">高</option>
        </select>
      </label>
    </div>

    <label>
      标签
      <input v-model="form.tagsText" placeholder="用空格、逗号或顿号分隔">
    </label>

    <label>
      截止时间
      <input v-model="form.deadlineText" type="datetime-local" required>
    </label>

    <p v-if="error.message" class="form-error">{{ error.message }}</p>

    <div class="form-actions">
      <button type="button" class="ghost" @click="emit('cancel')">取消</button>
      <button type="submit">{{ submitText }}</button>
    </div>
  </form>
</template>
