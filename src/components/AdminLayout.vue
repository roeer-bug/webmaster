<template>
  <div class="admin-container">
    <header class="bg-gray-800 text-white p-4">
      <div class="container mx-auto flex justify-between items-center">
        <h1 class="text-xl font-bold">{{ siteName }} 后台管理</h1>
        <nav>
          <RouterLink to="/" class="px-3 hover:underline">首页</RouterLink>
          <RouterLink to="/company" class="px-3 hover:underline">公司信息</RouterLink>
          <button @click="logout" class="ml-4 text-sm bg-red-500 px-3 py-1 rounded">退出</button>
        </nav>
      </div>
    </header>
    
    <main class="container mx-auto py-6">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()
const router = useRouter()

const siteName = import.meta.env.VITE_APP_NAME || '公司官网'

const logout = () => {
  authStore.logout()
}
</script>