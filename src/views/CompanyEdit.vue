<template>
  <div class="company-edit">
    <h1 class="text-2xl font-bold mb-6">公司信息管理</h1>
    
    <form @submit.prevent="saveCompanyInfo">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label class="block mb-2">公司名称</label>
          <input 
            v-model="company.name" 
            type="text" 
            class="w-full p-2 border rounded"
            required
          >
        </div>
        
        <div>
          <label class="block mb-2">联系电话</label>
          <input 
            v-model="company.phone" 
            type="tel" 
            class="w-full p-2 border rounded"
          >
        </div>
      </div>
      
      <div class="mb-6">
        <label class="block mb-2">公司简介</label>
        <RichEditor v-model="company.description" />
      </div>
      
      <div class="mb-6">
        <label class="block mb-2">公司地址</label>
        <textarea 
          v-model="company.address" 
          class="w-full p-2 border rounded min-h-[100px]"
        ></textarea>
      </div>
      
      <button 
        type="submit" 
        class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
      >
        保存信息
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TipTapEditor from '@/components/TipTapEditor.vue'

const company = ref({
  name: '',
  phone: '',
  description: '<p>我们是一家专注于企业服务的科技公司...</p>',
  address: ''
})

function saveCompanyInfo() {
  // 这里可以添加保存逻辑，比如调用API
  console.log('保存公司信息:', company.value)
}
</script>