import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: { public: true },
  },
  {
    path: '/',
    component: () => import('@/components/AdminLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '', name: 'Dashboard', component: () => import('@/views/Dashboard.vue') },
      { path: 'company', name: 'CompanyEdit', component: () => import('@/views/CompanyEdit.vue') },
      { path: 'settings', name: 'Settings', component: () => import('@/views/Settings.vue') },
      // src/router/index.ts
      { path: '/settings', name: 'Settings',component: () => import('@/views/Settings.vue'), meta: { requiresAuth: true } }
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.token) {
    return '/login'
  }

  if (to.meta.public && auth.token) {
    return '/'
  }
})

export default router

// Add the following declaration if not already present in your project
declare global {
  interface ImportMeta {
    readonly env: {
      readonly BASE_URL: string
      // add other env variables here if needed
    }
  }
}
