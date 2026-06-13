<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import TaskForm from '../components/TaskForm.vue'
import { useTaskStore } from '../stores'

const route = useRoute()
const router = useRouter()
const taskStore = useTaskStore()
const showEdit = ref(false)
const task = computed(() => taskStore.getTaskById(route.params.id))

const priorityMap = { low: '低', medium: '中', high: '高' }
const statusMap = { todo: '待处理', doing: '进行中', done: '已完成' }

const formatTime = (value) => (value ? new Date(value).toLocaleString('zh-CN') : '无')

const saveTask = (payload) => {
  taskStore.updateTask(task.value.id, payload)
  showEdit.value = false
}

const deleteTask = () => {
  if (window.confirm('确认删除这个任务吗？')) {
    taskStore.deleteTask(task.value.id)
    router.push('/')
  }
}
</script>

<template>
  <main class="detail-page">
    <button type="button" class="ghost back" @click="router.push('/')">返回看板</button>

    <section v-if="task" class="detail-panel">
      <header>
        <div>
          <h1>{{ task.title }}</h1>
          <p>{{ task.description || '暂无描述' }}</p>
        </div>
        <span :class="['status-pill', task.status]">{{ statusMap[task.status] }}</span>
      </header>

      <dl class="detail-grid">
        <div><dt>优先级</dt><dd>{{ priorityMap[task.priority] }}</dd></div>
        <div><dt>创建者</dt><dd>{{ task.creatorId }}</dd></div>
        <div><dt>截止时间</dt><dd>{{ formatTime(task.deadline) }}</dd></div>
        <div><dt>创建时间</dt><dd>{{ formatTime(task.createTime) }}</dd></div>
        <div><dt>更新时间</dt><dd>{{ formatTime(task.updateTime) }}</dd></div>
        <div><dt>完成时间</dt><dd>{{ formatTime(task.completedTime) }}</dd></div>
      </dl>

      <div class="tags">
        <span v-for="tag in task.tags" :key="tag">{{ tag }}</span>
      </div>

      <div class="detail-actions">
        <button type="button" @click="showEdit = true">编辑任务</button>
        <button type="button" @click="taskStore.moveTask(task.id, 'todo')">移到待处理</button>
        <button type="button" @click="taskStore.moveTask(task.id, 'doing')">移到进行中</button>
        <button type="button" @click="taskStore.moveTask(task.id, 'done')">标记完成</button>
        <button type="button" class="danger" @click="deleteTask">删除任务</button>
      </div>
    </section>

    <section v-else class="detail-panel">
      <h1>任务不存在</h1>
      <p>该任务可能已经被删除。</p>
    </section>

    <div v-if="showEdit && task" class="modal-backdrop" @click.self="showEdit = false">
      <div class="modal">
        <h2>编辑任务</h2>
        <TaskForm :task="task" mode="edit" @submit="saveTask" @cancel="showEdit = false" />
      </div>
    </div>
  </main>
</template>
