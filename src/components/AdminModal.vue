<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white rounded-lg shadow-lg w-full max-w-md">
      <div class="p-6">
        <h2 class="text-xl font-semibold mb-4">
          {{ admin?.id ? '编辑管理员' : '添加管理员' }}
        </h2>
        
        <form @submit.prevent="handleSubmit">
          <div class="mb-4">
            <label class="block mb-2">用户名</label>
            <input
              v-model="formData.username"
              type="text"
              class="w-full p-2 border rounded-md"
              required
            >
          </div>
          
          <div class="mb-4">
            <label class="block mb-2">邮箱</label>
            <input
              v-model="formData.email"
              type="email"
              class="w-full p-2 border rounded-md"
              required
            >
          </div>
          
          <div class="mb-4">
            <label class="block mb-2">角色</label>
            <select
              v-model="formData.role"
              class="w-full p-2 border rounded-md"
              required
            >
              <option value="超级管理员">超级管理员</option>
              <option value="内容编辑">内容编辑</option>
              <option value="访客">访客</option>
            </select>
          </div>
          
          <div class="mb-6" v-if="!admin?.id">
            <label class="block mb-2">初始密码</label>
            <input
              v-model="formData.password"
              type="password"
              class="w-full p-2 border rounded-md"
              required
            >
          </div>
          
          <div class="flex justify-end space-x-3">
            <button
              type="button"
              @click="$emit('close')"
              class="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              取消
            </button>
            <button
              type="submit"
              class="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              保存
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Admin } from '@/types'

const props = defineProps<{
  admin?: Admin | null
}>()

const emit = defineEmits(['save', 'close'])

// 表单数据
const formData = ref({
  id: 0,
  username: '',
  email: '',
  role: '内容编辑',
  password: ''
})

// 当传入的管理员数据变化时更新表单
watch(() => props.admin, (newAdmin) => {
  if (newAdmin) {
    formData.value = {
      id: newAdmin.id,
      username: newAdmin.username,
      email: newAdmin.email,
      role: newAdmin.role,
      password: '' // 密码不显示
    }
  } else {
    resetForm()
  }
}, { immediate: true })

// 重置表单
const resetForm = () => {
  formData.value = {
    id: 0,
    username: '',
    email: '',
    role: '内容编辑',
    password: ''
  }
}

// 处理表单提交
const handleSubmit = () => {
  emit('save', { ...formData.value })
  resetForm()
}
</script>