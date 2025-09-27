import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: {
      title: '登录',
      requiresAuth: false
    }
  },
  {
    path: '/',
    name: 'Layout',
    component: () => import('@/layout/index.vue'),
    redirect: '/dashboard',
    meta: {
      title: '低代码平台',
      requiresAuth: true
    },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard.vue'),
        meta: {
          title: '工作台',
          icon: 'Monitor',
          requiresAuth: true
        }
      },
      {
        path: 'components',
        name: 'Components',
        component: () => import('@/views/Components.vue'),
        meta: {
          title: '组件库',
          icon: 'Grid',
          requiresAuth: true
        }
      },
      {
        path: 'page-designer',
        name: 'PageDesigner',
        component: () => import('@/views/PageDesigner.vue'),
        meta: {
          title: '页面设计器',
          icon: 'Edit',
          requiresAuth: true
        }
      },
      {
        path: 'data-source',
        name: 'DataSource',
        component: () => import('@/views/DataSource.vue'),
        meta: {
          title: '数据源管理',
          icon: 'Database',
          requiresAuth: true
        }
      },
      {
        path: 'form-designer',
        name: 'FormDesigner',
        component: () => import('@/views/FormDesigner.vue'),
        meta: {
          title: '表单设计器',
          icon: 'Document',
          requiresAuth: true
        }
      },
      {
        path: 'settings',
        name: 'Settings',
        component: () => import('@/views/Settings.vue'),
        meta: {
          title: '系统设置',
          icon: 'Setting',
          requiresAuth: true
        }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/404.vue'),
    meta: {
      title: '页面不存在',
      requiresAuth: false
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  
  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - 低代码平台` : '低代码平台'
  
  // 检查是否需要认证
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next('/login')
    return
  }
  
  // 如果已登录且访问登录页，重定向到首页
  if (to.path === '/login' && userStore.isLoggedIn) {
    next('/')
    return
  }
  
  next()
})

export default router
