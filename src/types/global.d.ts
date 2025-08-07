declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

// 公司信息类型
interface CompanyInfo {
  name: string
  phone: string
  description: string
  address: string
}

// 团队成员类型
interface TeamMember {
  id: number
  name: string
  position: string
  avatar: string
}
