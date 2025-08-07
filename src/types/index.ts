// 管理员类型
export interface Admin {
  id: number
  username: string
  email: string
  role: string
  password?: string
}

// 常规设置类型
export interface GeneralSettings {
  siteTitle: string
  siteDescription: string
  favicon: string
}

// SEO设置类型
export interface SeoSettings {
  metaTitle: string
  metaDescription: string
  metaKeywords: string
}

// 安全设置类型
export interface SecuritySettings {
  requireStrongPassword: boolean
  enable2FA: boolean
  passwordExpiryDays: number
  maxFailedAttempts: number
  lockoutMinutes: number
}