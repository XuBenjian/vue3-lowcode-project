import axios from 'axios'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'

// 创建axios实例
const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers.Authorization = `Bearer ${userStore.token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    const { data } = response
    
    // 如果是mock数据，直接返回
    if (data.mock) {
      return data.data
    }
    
    // 正常响应处理
    if (data.code === 200) {
      return data.data
    } else {
      ElMessage.error(data.message || '请求失败')
      return Promise.reject(new Error(data.message || '请求失败'))
    }
  },
  (error) => {
    const { response } = error
    
    if (response) {
      const { status, data } = response
      
      switch (status) {
        case 401:
          ElMessage.error('登录已过期，请重新登录')
          const userStore = useUserStore()
          userStore.logout()
          window.location.href = '/login'
          break
        case 403:
          ElMessage.error('没有权限访问')
          break
        case 404:
          ElMessage.error('请求的资源不存在')
          break
        case 500:
          ElMessage.error('服务器内部错误')
          break
        default:
          ElMessage.error(data?.message || '请求失败')
      }
    } else {
      ElMessage.error('网络错误，请检查网络连接')
    }
    
    return Promise.reject(error)
  }
)

// Mock请求函数
export const mockRequest = async (config: any) => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 500))
  
  // 根据URL返回不同的mock数据
  const { url, method, data } = config
  
  if (url === '/api/user/login' && method === 'post') {
    const { username, password } = data
    
    if (username === 'admin' && password === '123456') {
      return {
        token: 'mock-token-' + Date.now(),
        userInfo: {
          id: '1',
          username: 'admin',
          nickname: '管理员',
          avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
          email: 'admin@example.com',
          phone: '13800138000',
          role: 'admin',
          permissions: ['*'],
          createTime: '2024-01-01 00:00:00',
          updateTime: '2024-01-01 00:00:00'
        }
      }
    } else {
      throw new Error('用户名或密码错误')
    }
  }
  
  if (url === '/api/user/info' && method === 'get') {
    return {
      id: '1',
      username: 'admin',
      nickname: '管理员',
      avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
      email: 'admin@example.com',
      phone: '13800138000',
      role: 'admin',
      permissions: ['*'],
      createTime: '2024-01-01 00:00:00',
      updateTime: '2024-01-01 00:00:00'
    }
  }
  
  if (url === '/api/user/logout' && method === 'post') {
    return {}
  }
  
  // 默认返回空数据
  return {}
}

export default request
