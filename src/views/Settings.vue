<template>
  <div class="settings-page">
    <h1 class="text-2xl font-bold mb-6">系统设置</h1>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <!-- 左侧导航 -->
      <div class="md:col-span-1">
        <nav class="bg-white rounded-lg shadow-sm p-4">
          <ul class="space-y-2">
            <li v-for="tab in tabs" :key="tab.id">
              <button
                @click="activeTab = tab.id"
                :class="[
                  'w-full text-left px-4 py-2 rounded-md transition-colors',
                  activeTab === tab.id 
                    ? 'bg-blue-100 text-blue-600 font-medium' 
                    : 'hover:bg-gray-100'
                ]"
              >
                {{ tab.label }}
              </button>
            </li>
          </ul>
        </nav>
      </div>
      
      <!-- 右侧内容区域 -->
      <div class="md:col-span-2">
        <div class="bg-white rounded-lg shadow-sm p-6">
          <!-- 常规设置 -->
          <div v-if="activeTab === 'general'">
            <h2 class="text-xl font-semibold mb-4">常规设置</h2>
            
            <form @submit.prevent="saveGeneralSettings">
              <div class="mb-4">
                <label class="block mb-2 font-medium">网站标题</label>
                <input
                  v-model="settings.siteTitle"
                  type="text"
                  class="w-full p-2 border rounded-md"
                  required
                >
              </div>
              
              <div class="mb-4">
                <label class="block mb-2 font-medium">网站描述</label>
                <textarea
                  v-model="settings.siteDescription"
                  class="w-full p-2 border rounded-md min-h-[100px]"
                ></textarea>
              </div>
              
              <div class="mb-6">
                <label class="block mb-2 font-medium">网站图标</label>
                <div class="flex items-center">
                  <img 
                    :src="settings.favicon || '/favicon.ico'" 
                    alt="Favicon" 
                    class="w-12 h-12 mr-4 object-contain border rounded"
                  >
                  <input
                    type="file"
                    accept="image/*"
                    @change="handleFaviconUpload"
                    class="border p-2 rounded-md"
                  >
                </div>
              </div>
              
              <button
                type="submit"
                class="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                保存设置
              </button>
            </form>
          </div>
          
          <!-- SEO 设置 -->
          <div v-if="activeTab === 'seo'">
            <h2 class="text-xl font-semibold mb-4">SEO 设置</h2>
            
            <form @submit.prevent="saveSeoSettings">
              <div class="mb-4">
                <label class="block mb-2 font-medium">Meta 标题</label>
                <input
                  v-model="seo.metaTitle"
                  type="text"
                  class="w-full p-2 border rounded-md"
                  required
                >
              </div>
              
              <div class="mb-4">
                <label class="block mb-2 font-medium">Meta 描述</label>
                <textarea
                  v-model="seo.metaDescription"
                  class="w-full p-2 border rounded-md min-h-[100px]"
                  maxlength="160"
                ></textarea>
                <p class="text-sm text-gray-500 mt-1">{{ seo.metaDescription.length }}/160 字符</p>
              </div>
              
              <div class="mb-4">
                <label class="block mb-2 font-medium">Meta 关键词</label>
                <input
                  v-model="seo.metaKeywords"
                  type="text"
                  class="w-full p-2 border rounded-md"
                  placeholder="逗号分隔的关键词"
                >
              </div>
              
              <button
                type="submit"
                class="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                保存 SEO 设置
              </button>
            </form>
          </div>
          
          <!-- 管理员设置 -->
          <div v-if="activeTab === 'admin'">
            <h2 class="text-xl font-semibold mb-4">管理员设置</h2>
            
            <div class="mb-6">
              <h3 class="text-lg font-medium mb-3">管理员账号</h3>
              <div class="overflow-x-auto">
                <table class="min-w-full bg-white">
                  <thead>
                    <tr>
                      <th class="py-2 px-4 border-b text-left">用户名</th>
                      <th class="py-2 px-4 border-b text-left">角色</th>
                      <th class="py-2 px-4 border-b text-left">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="admin in admins" :key="admin.id">
                      <td class="py-2 px-4 border-b">{{ admin.username }}</td>
                      <td class="py-2 px-4 border-b">{{ admin.role }}</td>
                      <td class="py-2 px-4 border-b">
                        <button 
                          @click="editAdmin(admin)"
                          class="text-blue-600 hover:text-blue-800 mr-3"
                        >
                          编辑
                        </button>
                        <button 
                          v-if="admin.id !== currentUser.id"
                          @click="confirmDeleteAdmin(admin)"
                          class="text-red-600 hover:text-red-800"
                        >
                          删除
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            
            <button
              @click="showAddAdminModal = true"
              class="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
            >
              <i class="fas fa-plus mr-2"></i>添加管理员
            </button>
          </div>
          
          <!-- 安全设置 -->
          <div v-if="activeTab === 'security'">
            <h2 class="text-xl font-semibold mb-4">安全设置</h2>
            
            <div class="mb-6">
              <h3 class="text-lg font-medium mb-3">密码策略</h3>
              <div class="space-y-3">
                <div class="flex items-center">
                  <input 
                    type="checkbox" 
                    id="requireStrongPassword"
                    v-model="security.requireStrongPassword"
                    class="mr-2"
                  >
                  <label for="requireStrongPassword">要求强密码</label>
                </div>
                
                <div class="flex items-center">
                  <input 
                    type="checkbox" 
                    id="enable2FA"
                    v-model="security.enable2FA"
                    class="mr-2"
                  >
                  <label for="enable2FA">启用双因素认证</label>
                </div>
                
                <div class="flex items-center">
                  <input 
                    type="number" 
                    v-model="security.passwordExpiryDays"
                    min="0"
                    class="w-20 mr-2 p-1 border rounded"
                  >
                  <label>天后密码过期（0表示永不过期）</label>
                </div>
              </div>
            </div>
            
            <div class="mb-6">
              <h3 class="text-lg font-medium mb-3">登录安全</h3>
              <div class="space-y-3">
                <div class="flex items-center">
                  <input 
                    type="number" 
                    v-model="security.maxFailedAttempts"
                    min="1"
                    class="w-20 mr-2 p-1 border rounded"
                  >
                  <label>最大失败尝试次数后锁定账号</label>
                </div>
                
                <div class="flex items-center">
                  <input 
                    type="number" 
                    v-model="security.lockoutMinutes"
                    min="1"
                    class="w-20 mr-2 p-1 border rounded"
                  >
                  <label>账号锁定时间（分钟）</label>
                </div>
              </div>
            </div>
            
            <button
              @click="saveSecuritySettings"
              class="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              保存安全设置
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 添加/编辑管理员模态框 -->
    <AdminModal 
      v-if="showAddAdminModal"
      :admin="editingAdmin"
      @save="handleSaveAdmin"
      @close="showAddAdminModal = false"
    />
    
    <!-- 删除确认模态框 -->
    <ConfirmationModal 
      v-if="showDeleteConfirmation"
      title="确认删除管理员"
      :message="`确定要删除管理员 ${adminToDelete?.username} 吗？此操作不可撤销。`"
      @confirm="deleteAdmin"
      @cancel="showDeleteConfirmation = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import AdminModal from '@/components/AdminModal.vue'
import ConfirmationModal from '@/components/ConfirmationModal.vue'
import type { Admin } from '@/types'

// 标签页配置
const tabs = [
  { id: 'general', label: '常规设置' },
  { id: 'seo', label: 'SEO 设置' },
  { id: 'admin', label: '管理员设置' },
  { id: 'security', label: '安全设置' }
]

// 当前激活的标签页
const activeTab = ref('general')

// 常规设置数据
const settings = reactive({
  siteTitle: '公司名称',
  siteDescription: '公司简介描述',
  favicon: ''
})

// SEO 设置数据
const seo = reactive({
  metaTitle: '',
  metaDescription: '',
  metaKeywords: ''
})

// 安全设置数据
const security = reactive({
  requireStrongPassword: true,
  enable2FA: false,
  passwordExpiryDays: 90,
  maxFailedAttempts: 5,
  lockoutMinutes: 30
})

// 管理员列表
const admins = ref<Admin[]>([
  { id: 1, username: 'admin', role: '超级管理员', email: 'admin@example.com' },
  { id: 2, username: 'editor', role: '内容编辑', email: 'editor@example.com' }
])

// 当前登录用户
const authStore = useAuthStore()
const currentUser = authStore.user

// 模态框控制
const showAddAdminModal = ref(false)
const showDeleteConfirmation = ref(false)

// 正在编辑的管理员
const editingAdmin = ref<Admin | null>(null)
const adminToDelete = ref<Admin | null>(null)

// 处理图标上传
const handleFaviconUpload = (event: Event) => {
  const input = event.target as HTMLInputElement
  if (input.files && input.files[0]) {
    const file = input.files[0]
    const reader = new FileReader()
    
    reader.onload = (e) => {
      if (e.target?.result) {
        settings.favicon = e.target.result as string
      }
    }
    
    reader.readAsDataURL(file)
  }
}

// 保存常规设置
const saveGeneralSettings = () => {
  console.log('保存常规设置:', settings)
  // 这里通常调用API保存设置
  alert('常规设置已保存！')
}

// 保存SEO设置
const saveSeoSettings = () => {
  console.log('保存SEO设置:', seo)
  // 这里通常调用API保存设置
  alert('SEO设置已保存！')
}

// 保存安全设置
const saveSecuritySettings = () => {
  console.log('保存安全设置:', security)
  // 这里通常调用API保存设置
  alert('安全设置已保存！')
}

// 编辑管理员
const editAdmin = (admin: Admin) => {
  editingAdmin.value = { ...admin }
  showAddAdminModal.value = true
}

// 确认删除管理员
const confirmDeleteAdmin = (admin: Admin) => {
  adminToDelete.value = admin
  showDeleteConfirmation.value = true
}

// 删除管理员
const deleteAdmin = () => {
  if (adminToDelete.value) {
    admins.value = admins.value.filter(a => a.id !== adminToDelete.value?.id)
    showDeleteConfirmation.value = false
    alert(`管理员 ${adminToDelete.value.username} 已删除`)
  }
}

// 保存管理员
const handleSaveAdmin = (adminData: Admin) => {
  if (adminData.id) {
    // 更新现有管理员
    const index = admins.value.findIndex(a => a.id === adminData.id)
    if (index !== -1) {
      admins.value[index] = adminData
    }
  } else {
    // 添加新管理员
    const newAdmin = {
      ...adminData,
      id: Math.max(...admins.value.map(a => a.id), 0) + 1
    }
    admins.value.push(newAdmin)
  }
  
  showAddAdminModal.value = false
  editingAdmin.value = null
}

// 组件挂载时加载设置
onMounted(() => {
  // 模拟从API加载设置
  setTimeout(() => {
    settings.siteTitle = '某某科技有限公司'
    settings.siteDescription = '我们是一家专注于企业服务的科技公司...'
    seo.metaTitle = '某某科技 - 专业企业解决方案提供商'
    seo.metaDescription = '某某科技提供专业的企业IT解决方案，包括网站建设、软件开发、系统集成等服务。'
    seo.metaKeywords = '企业IT解决方案, 网站建设, 软件开发, 系统集成'
  }, 500)
})
</script>

<style scoped>
.settings-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

table {
  border-collapse: collapse;
  width: 100%;
}

th, td {
  border: 1px solid #e2e8f0;
  padding: 12px 15px;
  text-align: left;
}

th {
  background-color: #f7fafc;
  font-weight: 600;
}

tr:nth-child(even) {
  background-color: #f8fafc;
}
</style>