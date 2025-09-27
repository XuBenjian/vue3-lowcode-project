import { createMockResponse, createErrorResponse, mockDelay, mockDataGenerator } from './index'
import type { UserInfo, LoginForm, LoginResponse } from '@/types/user'

// 模拟用户数据
const mockUsers: UserInfo[] = [
  {
    id: '1',
    username: 'admin',
    nickname: '管理员',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    email: 'admin@example.com',
    phone: '13800138000',
    role: 'admin',
    permissions: ['*'],
    createTime: '2024-01-01 00:00:00',
    updateTime: '2024-01-15 14:30:00'
  },
  {
    id: '2',
    username: 'user1',
    nickname: '普通用户',
    avatar: 'https://cube.elemecdn.com/9/c2/f0ee8a3c7c9638a54940382568c9dpng.png',
    email: 'user1@example.com',
    phone: '13800138001',
    role: 'user',
    permissions: ['read', 'write'],
    createTime: '2024-01-02 10:00:00',
    updateTime: '2024-01-14 09:15:00'
  },
  {
    id: '3',
    username: 'editor',
    nickname: '编辑员',
    avatar: 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png',
    email: 'editor@example.com',
    phone: '13800138002',
    role: 'editor',
    permissions: ['read', 'write', 'edit'],
    createTime: '2024-01-03 14:30:00',
    updateTime: '2024-01-13 16:45:00'
  }
]

// 模拟登录
export const mockLogin = async (loginForm: LoginForm): Promise<LoginResponse> => {
  await mockDelay()
  
  // 模拟网络错误
  if (Math.random() < 0.05) {
    throw new Error('网络连接失败')
  }
  
  const { username, password } = loginForm
  
  // 验证用户名和密码
  if (username === 'admin' && password === '123456') {
    const user = mockUsers.find(u => u.username === username)
    if (user) {
      return {
        token: 'mock-token-' + Date.now(),
        userInfo: user
      }
    }
  }
  
  throw new Error('用户名或密码错误')
}

// 模拟获取用户信息
export const mockGetUserInfo = async (): Promise<UserInfo> => {
  await mockDelay()
  
  // 模拟网络错误
  if (Math.random() < 0.05) {
    throw new Error('网络连接失败')
  }
  
  // 返回管理员用户信息
  const user = mockUsers.find(u => u.username === 'admin')
  if (user) {
    return user
  }
  
  throw new Error('用户信息获取失败')
}

// 模拟获取用户列表
export const mockGetUserList = async (params: any) => {
  await mockDelay()
  
  const { page = 1, pageSize = 10, keyword = '' } = params
  
  // 模拟搜索
  let filteredUsers = mockUsers
  if (keyword) {
    filteredUsers = mockUsers.filter(user => 
      user.username.includes(keyword) || 
      user.nickname.includes(keyword) ||
      user.email.includes(keyword)
    )
  }
  
  // 模拟分页
  const start = (page - 1) * pageSize
  const end = start + pageSize
  const list = filteredUsers.slice(start, end)
  
  return {
    list,
    total: filteredUsers.length,
    page,
    pageSize
  }
}

// 模拟创建用户
export const mockCreateUser = async (userData: Partial<UserInfo>) => {
  await mockDelay()
  
  const newUser: UserInfo = {
    id: mockDataGenerator.id(),
    username: userData.username || mockDataGenerator.string(8),
    nickname: userData.nickname || mockDataGenerator.string(6),
    avatar: userData.avatar || mockDataGenerator.avatar(),
    email: userData.email || mockDataGenerator.email(),
    phone: userData.phone || mockDataGenerator.phone(),
    role: userData.role || 'user',
    permissions: userData.permissions || ['read'],
    createTime: new Date().toLocaleString('zh-CN'),
    updateTime: new Date().toLocaleString('zh-CN')
  }
  
  mockUsers.push(newUser)
  return newUser
}

// 模拟更新用户
export const mockUpdateUser = async (id: string, userData: Partial<UserInfo>) => {
  await mockDelay()
  
  const index = mockUsers.findIndex(user => user.id === id)
  if (index === -1) {
    throw new Error('用户不存在')
  }
  
  mockUsers[index] = {
    ...mockUsers[index],
    ...userData,
    updateTime: new Date().toLocaleString('zh-CN')
  }
  
  return mockUsers[index]
}

// 模拟删除用户
export const mockDeleteUser = async (id: string) => {
  await mockDelay()
  
  const index = mockUsers.findIndex(user => user.id === id)
  if (index === -1) {
    throw new Error('用户不存在')
  }
  
  mockUsers.splice(index, 1)
  return true
}

// 模拟批量删除用户
export const mockBatchDeleteUsers = async (ids: string[]) => {
  await mockDelay()
  
  ids.forEach(id => {
    const index = mockUsers.findIndex(user => user.id === id)
    if (index !== -1) {
      mockUsers.splice(index, 1)
    }
  })
  
  return true
}

// 模拟重置密码
export const mockResetPassword = async (id: string) => {
  await mockDelay()
  
  const user = mockUsers.find(u => u.id === id)
  if (!user) {
    throw new Error('用户不存在')
  }
  
  return {
    newPassword: '123456',
    message: '密码已重置为默认密码：123456'
  }
}

// 模拟修改密码
export const mockChangePassword = async (oldPassword: string, newPassword: string) => {
  await mockDelay()
  
  if (oldPassword !== '123456') {
    throw new Error('原密码错误')
  }
  
  return {
    message: '密码修改成功'
  }
}

// 模拟获取用户权限
export const mockGetUserPermissions = async (userId: string) => {
  await mockDelay()
  
  const user = mockUsers.find(u => u.id === userId)
  if (!user) {
    throw new Error('用户不存在')
  }
  
  return user.permissions
}

// 模拟更新用户权限
export const mockUpdateUserPermissions = async (userId: string, permissions: string[]) => {
  await mockDelay()
  
  const user = mockUsers.find(u => u.id === userId)
  if (!user) {
    throw new Error('用户不存在')
  }
  
  user.permissions = permissions
  user.updateTime = new Date().toLocaleString('zh-CN')
  
  return user
}
