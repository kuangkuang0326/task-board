import { defineStore } from 'pinia'

const today = new Date()
const tomorrow = new Date(today)
tomorrow.setDate(today.getDate() + 1)
const nextWeek = new Date(today)
nextWeek.setDate(today.getDate() + 7)
const yesterday = new Date(today)
yesterday.setDate(today.getDate() - 1)

const normalizeTask = (task) => ({
  id: task.id ?? Date.now(),
  title: task.title?.trim() ?? '',
  description: task.description ?? '',
  status: task.status ?? 'todo',
  priority: task.priority ?? 'medium',
  tags: Array.isArray(task.tags) ? task.tags : [],
  deadline: Number(task.deadline) || tomorrow.getTime(),
  createTime: task.createTime ?? Date.now(),
  updateTime: task.updateTime ?? Date.now(),
  completedTime: task.completedTime ?? null,
  creatorId: task.creatorId ?? 'student-001',
})

export const useTaskStore = defineStore('task', {
  state: () => ({
    tasks: [
      normalizeTask({
        id: 171999001,
        title: '完成 Web 实验五报告',
        description: '整理 Pinia store、看板组件和运行截图。',
        status: 'doing',
        priority: 'high',
        tags: ['实验报告', 'Web'],
        deadline: tomorrow.getTime(),
      }),
      normalizeTask({
        id: 171999002,
        title: '复习机器学习期末重点',
        description: '整理 SVM、决策树和神经网络章节。',
        status: 'todo',
        priority: 'medium',
        tags: ['期末复习', '机器学习'],
        deadline: nextWeek.getTime(),
      }),
      normalizeTask({
        id: 171999003,
        title: '提交算法作业',
        description: '动态规划练习题已经提交。',
        status: 'done',
        priority: 'low',
        tags: ['算法作业'],
        deadline: yesterday.getTime(),
        completedTime: Date.now(),
      }),
    ],
    filter: {
      priority: 'all',
      tags: [],
    },
    searchKeyword: '',
  }),
  getters: {
    todoTasks: (state) => state.tasks.filter((task) => task.status === 'todo'),
    doingTasks: (state) => state.tasks.filter((task) => task.status === 'doing'),
    doneTasks: (state) => state.tasks.filter((task) => task.status === 'done'),
    tasksByPriority: (state) => state.tasks.reduce((groups, task) => {
      groups[task.priority].push(task)
      return groups
    }, { low: [], medium: [], high: [] }),
    overdueTasksCount: (state) => state.tasks.filter((task) => (
      task.status !== 'done' && task.deadline && task.deadline < Date.now()
    )).length,
    todayCompletedCount: (state) => {
      const start = new Date()
      start.setHours(0, 0, 0, 0)
      return state.tasks.filter((task) => (
        task.status === 'done' && task.completedTime >= start.getTime()
      )).length
    },
    completionRate: (state) => {
      if (!state.tasks.length) return 0
      return Math.round((state.tasks.filter((task) => task.status === 'done').length / state.tasks.length) * 100)
    },
    filteredTasks: (state) => {
      const keyword = state.searchKeyword.trim().toLowerCase()
      return state.tasks.filter((task) => {
        const matchesPriority = state.filter.priority === 'all' || task.priority === state.filter.priority
        const matchesTags = state.filter.tags.every((tag) => task.tags.includes(tag))
        const content = `${task.title} ${task.description}`.toLowerCase()
        const matchesKeyword = !keyword || content.includes(keyword)
        return matchesPriority && matchesTags && matchesKeyword
      })
    },
    allTags: (state) => [...new Set(state.tasks.flatMap((task) => task.tags))],
    getTaskById: (state) => (id) => state.tasks.find((task) => task.id === Number(id)),
  },
  actions: {
    addTask(task) {
      this.tasks.unshift(normalizeTask({ ...task, id: Date.now(), createTime: Date.now(), updateTime: Date.now() }))
    },
    updateTask(id, updates) {
      const task = this.tasks.find((item) => item.id === Number(id))
      if (!task) return
      Object.assign(task, updates, { updateTime: Date.now() })
    },
    deleteTask(id) {
      this.tasks = this.tasks.filter((task) => task.id !== Number(id))
    },
    moveTask(id, newStatus) {
      if (!['todo', 'doing', 'done'].includes(newStatus)) return
      const task = this.tasks.find((item) => item.id === Number(id))
      if (!task) return
      task.status = newStatus
      task.updateTime = Date.now()
      task.completedTime = newStatus === 'done' ? Date.now() : null
    },
    searchTasks(keyword) {
      this.searchKeyword = keyword
    },
    filterByPriority(priority) {
      this.filter.priority = priority
    },
    filterByTags(tags) {
      this.filter.tags = tags
    },
    clearFilters() {
      this.filter = { priority: 'all', tags: [] }
      this.searchKeyword = ''
    },
  },
  persist: {
    key: 'taskboard-tasks',
    storage: localStorage,
  },
})
