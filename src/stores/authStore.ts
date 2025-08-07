import { defineStore } from 'pinia'
import { ref } from 'vue'
import router from '@/router'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('admin_token') || '')
  const user = ref({
    name: '管理员',
    role: 'admin',
  })

  const login = async (username: string, password: string) => {
    if (username === 'admin' && password === 'admin123') {
      token.value = 'demo_token_' + Date.now()
      localStorage.setItem('admin_token', token.value)
      router.push('/')
      return true
    }
    return false
  }

  const logout = () => {
    token.value = ''
    localStorage.removeItem('admin_token')
    router.push('/login')
  }

  return { token, user, login, logout }
})
