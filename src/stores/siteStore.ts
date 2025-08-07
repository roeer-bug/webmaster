import { defineStore } from 'pinia'

export const useSiteStore = defineStore('site', {
  state: () => ({
    companyInfo: {
      name: '',
      description: '',
      logo: '',
    },
    teamMembers: [] as TeamMember[],
    siteSettings: {
      seoTitle: '',
      seoDescription: '',
    },
  }),
  actions: {
    async loadSiteData() {
      // 从API加载数据
      const res = await fetch('/api/site-config')
      Object.assign(this, await res.json())
    },
    updateCompanyInfo(payload: Partial<CompanyInfo>) {
      Object.assign(this.companyInfo, payload)
      // 自动保存到后端
      this.saveToBackend()
    },
  },
})
