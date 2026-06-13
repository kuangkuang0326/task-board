<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import FilterBar from '../components/FilterBar.vue'
import TaskColumn from '../components/TaskColumn.vue'
import TaskForm from '../components/TaskForm.vue'
import { useTaskStore, useUserStore } from '../stores'

const router = useRouter()
const taskStore = useTaskStore()
const userStore = useUserStore()
const showForm = ref(false)
const editingTask = ref(null)
const formMode = ref('create')

const columnMap = [
  { title: '待处理', status: 'todo' },
  { title: '进行中', status: 'doing' },
  { title: '已完成', status: 'done' },
]

const visibleTasks = computed(() => taskStore.filteredTasks)
const tasksByStatus = computed(() => ({
  todo: visibleTasks.value.filter((task) => task.status === 'todo'),
  doing: visibleTasks.value.filter((task) => task.status === 'doing'),
  done: visibleTasks.value.filter((task) => task.status === 'done'),
}))

const openCreateForm = (status = 'todo') => {
  editingTask.value = { status, priority: 'medium', tags: [] }
  formMode.value = 'create'
  showForm.value = true
}

const openEditForm = (task) => {
  editingTask.value = { ...task }
  formMode.value = 'edit'
  showForm.value = true
}

const closeForm = () => {
  showForm.value = false
  editingTask.value = null
}

const saveTask = (payload) => {
  if (formMode.value === 'edit') {
    taskStore.updateTask(editingTask.value.id, payload)
  } else {
    taskStore.addTask({ ...payload, creatorId: userStore.userId })
  }
  closeForm()
}

const deleteTask = (id) => {
  if (window.confirm('确认删除这个任务吗？')) {
    taskStore.deleteTask(id)
  }
}

const updateFilter = (filter) => {
  taskStore.filterByPriority(filter.priority)
  taskStore.filterByTags(filter.tags)
}
</script>

<template>
  <main class="board-page">
    <section class="toolbar">
      <div>
        <h1>协作任务板</h1>
        <p>{{ userStore.username }}，今天也把任务安排得清清楚楚。</p>
      </div>
      <div class="toolbar-actions">
        <input
          :value="taskStore.searchKeyword"
          type="search"
          placeholder="搜索标题或描述"
          @input="taskStore.searchTasks($event.target.value)"
        >
        <button type="button" @click="openCreateForm()">添加任务</button>
      </div>
    </section>

    <FilterBar
      :filter="taskStore.filter"
      :tags="taskStore.allTags"
      @update:filter="updateFilter"
      @clear="taskStore.clearFilters"
    />

    <section class="board-grid">
      <TaskColumn
        v-for="column in columnMap"
        :key="column.status"
        :title="column.title"
        :status="column.status"
        :tasks="tasksByStatus[column.status]"
        @add-task="openCreateForm"
        @task-click="router.push(`/tasks/${$event.id}`)"
        @edit-task="openEditForm"
        @delete-task="deleteTask"
        @move-task="taskStore.moveTask"
      />
    </section>

    <section class="summary-strip">
      <span>总任务：{{ taskStore.tasks.length }}</span>
      <span>今日完成：{{ taskStore.todayCompletedCount }}</span>
      <span>逾期：{{ taskStore.overdueTasksCount }}</span>
      <span>完成率：{{ taskStore.completionRate }}%</span>
    </section>

    <div v-if="showForm" class="modal-backdrop" @click.self="closeForm">
      <div class="modal">
        <h2>{{ formMode === 'edit' ? '编辑任务' : '添加任务' }}</h2>
        <TaskForm :task="editingTask" :mode="formMode" @submit="saveTask" @cancel="closeForm" />
      </div>
    </div>
  </main>
</template>
