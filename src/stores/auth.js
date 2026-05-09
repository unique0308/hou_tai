import { defineStore } from 'pinia'

const STORAGE_KEY = 'wonder-admin-auth'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'),
  }),
  getters: {
    isLoggedIn: (state) => Boolean(state.user),
  },
  actions: {
    login(account = 'demo.operator') {
      this.user = {
        account,
        name: '空生',
        role: '数据运营',
        avatar:
          'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=96&q=80',
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.user))
    },
    logout() {
      this.user = null
      localStorage.removeItem(STORAGE_KEY)
    },
  },
})
