import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    userId: 'student-001',
    username: '期末冲刺同学',
    avatar: '学',
  }),
  actions: {
    login(userInfo) {
      this.userId = userInfo.userId
      this.username = userInfo.username
      this.avatar = userInfo.avatar || this.username.slice(0, 1)
    },
    logout() {
      this.userId = ''
      this.username = ''
      this.avatar = ''
    },
    updateProfile(updates) {
      Object.assign(this, updates)
    },
  },
  persist: {
    key: 'taskboard-user',
    storage: localStorage,
  },
})
