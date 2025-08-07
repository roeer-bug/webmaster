<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
      <h1 class="text-2xl font-bold mb-6 text-center">后台管理系统</h1>
      
      <form @submit.prevent="handleLogin">
        <div class="mb-4">
          <label class="block mb-2">用户名</label>
          <input 
            v-model="username" 
            type="text" 
            class="w-full p-2 border rounded"
            required
          >
        </div>
        
        <div class="mb-6">
          <label class="block mb-2">密码</label>
          <input 
            v-model="password" 
            type="password" 
            class="w-full p-2 border rounded"
            required
          >
        </div>
        
        <button 
          type="submit" 
          class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          :disabled="loading"
        >
          {{ loading ? '登录中...' : '登录系统' }}
        </button>
        
        <div v-if="errorMessage" class="mt-4 text-red-500 text-center">
          {{ errorMessage }}
        </div>
      </form>
      
      <div class="mt-8 text-center text-gray-500 text-sm">
        测试账号: admin / admin123
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const loading = ref(false)
const errorMessage = ref('')
const authStore = useAuthStore()
const router = useRouter()

const handleLogin = async () => {
  loading.value = true
  errorMessage.value = ''
  
  try {
    const success = await authStore.login(username.value, password.value)
    if (!success) {
      errorMessage.value = '用户名或密码错误'
    }
  } catch (error) {
    errorMessage.value = '登录失败，请重试'
  } finally {
    loading.value = false
  }
}
</script>