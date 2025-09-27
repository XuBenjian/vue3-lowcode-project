// Mock数据管理
export interface MockResponse<T = any> {
  code: number
  message: string
  data: T
  mock?: boolean
}

// 通用响应格式
export const createMockResponse = <T>(data: T, message = '操作成功'): MockResponse<T> => ({
  code: 200,
  message,
  data,
  mock: true
})

// 错误响应格式
export const createErrorResponse = (message = '操作失败', code = 500): MockResponse => ({
  code,
  message,
  data: null,
  mock: true
})

// 分页响应格式
export interface PaginationResponse<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

export const createPaginationResponse = <T>(
  list: T[],
  total: number,
  page = 1,
  pageSize = 10
): MockResponse<PaginationResponse<T>> => {
  return createMockResponse({
    list,
    total,
    page,
    pageSize
  })
}

// 模拟延迟
export const mockDelay = (ms = 300) => {
  return new Promise(resolve => setTimeout(resolve, ms + Math.random() * 200))
}

// 模拟网络错误
export const mockNetworkError = () => {
  return Math.random() < 0.1 // 10% 概率模拟网络错误
}

// 模拟数据生成器
export const mockDataGenerator = {
  // 生成随机ID
  id: () => Date.now().toString() + Math.random().toString(36).substr(2, 9),
  
  // 生成随机字符串
  string: (length = 8) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    let result = ''
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return result
  },
  
  // 生成随机数字
  number: (min = 0, max = 100) => Math.floor(Math.random() * (max - min + 1)) + min,
  
  // 生成随机日期
  date: (start = new Date(2020, 0, 1), end = new Date()) => {
    const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
    return date.toISOString().split('T')[0]
  },
  
  // 生成随机时间
  datetime: (start = new Date(2020, 0, 1), end = new Date()) => {
    const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
    return date.toLocaleString('zh-CN')
  },
  
  // 生成随机邮箱
  email: () => {
    const domains = ['gmail.com', 'qq.com', '163.com', '126.com', 'sina.com']
    const domain = domains[Math.floor(Math.random() * domains.length)]
    return `${mockDataGenerator.string(6)}@${domain}`
  },
  
  // 生成随机手机号
  phone: () => {
    const prefixes = ['138', '139', '188', '189', '158', '159']
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)]
    return prefix + Math.floor(Math.random() * 100000000).toString().padStart(8, '0')
  },
  
  // 生成随机IP地址
  ip: () => {
    return `${mockDataGenerator.number(1, 255)}.${mockDataGenerator.number(1, 255)}.${mockDataGenerator.number(1, 255)}.${mockDataGenerator.number(1, 255)}`
  },
  
  // 生成随机状态
  status: (statuses = ['active', 'inactive', 'pending']) => {
    return statuses[Math.floor(Math.random() * statuses.length)]
  },
  
  // 生成随机颜色
  color: () => {
    const colors = ['#409eff', '#67c23a', '#e6a23c', '#f56c6c', '#909399', '#9c27b0']
    return colors[Math.floor(Math.random() * colors.length)]
  },
  
  // 生成随机头像
  avatar: () => {
    const avatars = [
      'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
      'https://cube.elemecdn.com/9/c2/f0ee8a3c7c9638a54940382568c9dpng.png',
      'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'
    ]
    return avatars[Math.floor(Math.random() * avatars.length)]
  }
}

// 数据存储
export class MockStorage {
  private static instance: MockStorage
  private storage: Map<string, any> = new Map()
  
  static getInstance(): MockStorage {
    if (!MockStorage.instance) {
      MockStorage.instance = new MockStorage()
    }
    return MockStorage.instance
  }
  
  set(key: string, value: any): void {
    this.storage.set(key, value)
  }
  
  get(key: string): any {
    return this.storage.get(key)
  }
  
  delete(key: string): boolean {
    return this.storage.delete(key)
  }
  
  clear(): void {
    this.storage.clear()
  }
  
  has(key: string): boolean {
    return this.storage.has(key)
  }
  
  keys(): string[] {
    return Array.from(this.storage.keys())
  }
  
  values(): any[] {
    return Array.from(this.storage.values())
  }
}

// 导出Mock存储实例
export const mockStorage = MockStorage.getInstance()
