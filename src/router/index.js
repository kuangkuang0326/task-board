import { createRouter, createWebHistory } from 'vue-router'
import Board from '../views/Board.vue'
import TaskDetail from '../views/TaskDetail.vue'
import Stats from '../views/Stats.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'board', component: Board },
    { path: '/tasks/:id', name: 'task-detail', component: TaskDetail, props: true },
    { path: '/stats', name: 'stats', component: Stats },
  ],
})

export default router
