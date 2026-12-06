import { defineStore } from 'pinia'
import api from '../api/client'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('inner_user') || 'null'),
    token: localStorage.getItem('inner_token') || null,
    loading: false,
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
  },
  actions: {
    async login(credentials) {
      this.loading = true
      try {
        const { data } = await api.post('/auth/login', credentials)
        this.token = data.token
        this.user = data.user
        localStorage.setItem('inner_token', data.token)
        localStorage.setItem('inner_user', JSON.stringify(data.user))
        return data
      } finally {
        this.loading = false
      }
    },
    async register(payload) {
      this.loading = true
      try {
        const { data } = await api.post('/auth/register', payload)
        this.token = data.token
        this.user = data.user
        localStorage.setItem('inner_token', data.token)
        localStorage.setItem('inner_user', JSON.stringify(data.user))
        return data
      } finally {
        this.loading = false
      }
    },
    async fetchMe() {
      if (!this.token) return
      const { data } = await api.get('/auth/me')
      this.user = data.user
      localStorage.setItem('inner_user', JSON.stringify(data.user))
    },
    async logout() {
      try {
        await api.post('/auth/logout')
      } catch {
        // ignore
      } finally {
        this.token = null
        this.user = null
        localStorage.removeItem('inner_token')
        localStorage.removeItem('inner_user')
      }
    },
  },
})
