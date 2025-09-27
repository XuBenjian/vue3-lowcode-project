import { createMockResponse, createErrorResponse, mockDelay, mockDataGenerator } from './index'

// 模拟数据源
const mockDataSources = [
  {
    id: '1',
    name: '主数据库',
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    database: 'main_db',
    username: 'root',
    password: '******',
    status: 'connected',
    maxConnections: 10,
    timeout: 30,
    description: '主要业务数据库',
    createTime: '2024-01-01 10:00:00',
    updateTime: '2024-01-15 14:30:00'
  },
  {
    id: '2',
    name: '用户数据库',
    type: 'postgresql',
    host: '192.168.1.100',
    port: 5432,
    database: 'user_db',
    username: 'postgres',
    password: '******',
    status: 'disconnected',
    maxConnections: 20,
    timeout: 60,
    description: '用户相关数据存储',
    createTime: '2024-01-02 14:30:00',
    updateTime: '2024-01-14 09:15:00'
  },
  {
    id: '3',
    name: '缓存数据库',
    type: 'redis',
    host: 'localhost',
    port: 6379,
    database: '0',
    username: '',
    password: '******',
    status: 'connected',
    maxConnections: 50,
    timeout: 10,
    description: '缓存和会话存储',
    createTime: '2024-01-03 09:15:00',
    updateTime: '2024-01-13 16:45:00'
  },
  {
    id: '4',
    name: '日志数据库',
    type: 'mongodb',
    host: 'localhost',
    port: 27017,
    database: 'log_db',
    username: 'mongodb',
    password: '******',
    status: 'connected',
    maxConnections: 5,
    timeout: 30,
    description: '系统日志存储',
    createTime: '2024-01-04 11:20:00',
    updateTime: '2024-01-12 11:20:00'
  }
]

// 模拟数据表
const mockTables = [
  {
    id: '1',
    name: 'users',
    comment: '用户表',
    rows: 1250,
    size: '2.5MB',
    createTime: '2024-01-01 10:00:00',
    updateTime: '2024-01-15 14:30:00',
    columns: [
      { name: 'id', type: 'int', comment: '用户ID', primary: true },
      { name: 'username', type: 'varchar', comment: '用户名', primary: false },
      { name: 'email', type: 'varchar', comment: '邮箱', primary: false },
      { name: 'phone', type: 'varchar', comment: '手机号', primary: false },
      { name: 'create_time', type: 'datetime', comment: '创建时间', primary: false }
    ]
  },
  {
    id: '2',
    name: 'orders',
    comment: '订单表',
    rows: 5600,
    size: '8.2MB',
    createTime: '2024-01-02 14:30:00',
    updateTime: '2024-01-14 09:15:00',
    columns: [
      { name: 'id', type: 'int', comment: '订单ID', primary: true },
      { name: 'user_id', type: 'int', comment: '用户ID', primary: false },
      { name: 'product_id', type: 'int', comment: '商品ID', primary: false },
      { name: 'amount', type: 'decimal', comment: '订单金额', primary: false },
      { name: 'status', type: 'varchar', comment: '订单状态', primary: false },
      { name: 'create_time', type: 'datetime', comment: '创建时间', primary: false }
    ]
  },
  {
    id: '3',
    name: 'products',
    comment: '商品表',
    rows: 890,
    size: '1.8MB',
    createTime: '2024-01-03 09:15:00',
    updateTime: '2024-01-13 16:45:00',
    columns: [
      { name: 'id', type: 'int', comment: '商品ID', primary: true },
      { name: 'name', type: 'varchar', comment: '商品名称', primary: false },
      { name: 'price', type: 'decimal', comment: '商品价格', primary: false },
      { name: 'stock', type: 'int', comment: '库存数量', primary: false },
      { name: 'category', type: 'varchar', comment: '商品分类', primary: false },
      { name: 'create_time', type: 'datetime', comment: '创建时间', primary: false }
    ]
  }
]

// 模拟获取数据源列表
export const mockGetDataSourceList = async (params: any) => {
  await mockDelay()
  
  const { page = 1, pageSize = 10, keyword = '', type = '' } = params
  
  // 模拟搜索和筛选
  let filteredDataSources = mockDataSources
  if (keyword) {
    filteredDataSources = filteredDataSources.filter(source => 
      source.name.includes(keyword) || 
      source.description.includes(keyword)
    )
  }
  if (type) {
    filteredDataSources = filteredDataSources.filter(source => 
      source.type === type
    )
  }
  
  // 模拟分页
  const start = (page - 1) * pageSize
  const end = start + pageSize
  const list = filteredDataSources.slice(start, end)
  
  return {
    list,
    total: filteredDataSources.length,
    page,
    pageSize
  }
}

// 模拟获取数据源详情
export const mockGetDataSourceDetail = async (id: string) => {
  await mockDelay()
  
  const dataSource = mockDataSources.find(ds => ds.id === id)
  if (!dataSource) {
    throw new Error('数据源不存在')
  }
  
  return dataSource
}

// 模拟创建数据源
export const mockCreateDataSource = async (dataSourceData: any) => {
  await mockDelay()
  
  const newDataSource = {
    id: mockDataGenerator.id(),
    name: dataSourceData.name || mockDataGenerator.string(8),
    type: dataSourceData.type || 'mysql',
    host: dataSourceData.host || 'localhost',
    port: dataSourceData.port || 3306,
    database: dataSourceData.database || 'test_db',
    username: dataSourceData.username || 'root',
    password: '******',
    status: 'disconnected',
    maxConnections: dataSourceData.maxConnections || 10,
    timeout: dataSourceData.timeout || 30,
    description: dataSourceData.description || '数据源描述',
    createTime: new Date().toLocaleString('zh-CN'),
    updateTime: new Date().toLocaleString('zh-CN')
  }
  
  mockDataSources.push(newDataSource)
  return newDataSource
}

// 模拟更新数据源
export const mockUpdateDataSource = async (id: string, dataSourceData: any) => {
  await mockDelay()
  
  const index = mockDataSources.findIndex(ds => ds.id === id)
  if (index === -1) {
    throw new Error('数据源不存在')
  }
  
  mockDataSources[index] = {
    ...mockDataSources[index],
    ...dataSourceData,
    updateTime: new Date().toLocaleString('zh-CN')
  }
  
  return mockDataSources[index]
}

// 模拟删除数据源
export const mockDeleteDataSource = async (id: string) => {
  await mockDelay()
  
  const index = mockDataSources.findIndex(ds => ds.id === id)
  if (index === -1) {
    throw new Error('数据源不存在')
  }
  
  mockDataSources.splice(index, 1)
  return true
}

// 模拟测试连接
export const mockTestConnection = async (id: string) => {
  await mockDelay()
  
  const dataSource = mockDataSources.find(ds => ds.id === id)
  if (!dataSource) {
    throw new Error('数据源不存在')
  }
  
  // 模拟连接测试
  const success = Math.random() > 0.2 // 80% 成功率
  
  if (success) {
    dataSource.status = 'connected'
    return {
      success: true,
      message: '连接测试成功',
      responseTime: Math.floor(Math.random() * 100) + 50 // 50-150ms
    }
  } else {
    dataSource.status = 'disconnected'
    throw new Error('连接测试失败：无法连接到数据库')
  }
}

// 模拟获取数据表列表
export const mockGetTableList = async (dataSourceId: string) => {
  await mockDelay()
  
  const dataSource = mockDataSources.find(ds => ds.id === dataSourceId)
  if (!dataSource) {
    throw new Error('数据源不存在')
  }
  
  return mockTables
}

// 模拟获取表结构
export const mockGetTableStructure = async (dataSourceId: string, tableName: string) => {
  await mockDelay()
  
  const table = mockTables.find(t => t.name === tableName)
  if (!table) {
    throw new Error('数据表不存在')
  }
  
  return table.columns
}

// 模拟获取表数据
export const mockGetTableData = async (dataSourceId: string, tableName: string, params: any) => {
  await mockDelay()
  
  const { page = 1, pageSize = 10 } = params
  const table = mockTables.find(t => t.name === tableName)
  if (!table) {
    throw new Error('数据表不存在')
  }
  
  // 模拟数据
  const mockData = []
  for (let i = 0; i < Math.min(pageSize, 10); i++) {
    const row: any = {}
    table.columns.forEach(column => {
      switch (column.type) {
        case 'int':
          row[column.name] = Math.floor(Math.random() * 1000)
          break
        case 'varchar':
          row[column.name] = mockDataGenerator.string(8)
          break
        case 'decimal':
          row[column.name] = (Math.random() * 1000).toFixed(2)
          break
        case 'datetime':
          row[column.name] = new Date().toLocaleString('zh-CN')
          break
        default:
          row[column.name] = mockDataGenerator.string(6)
      }
    })
    mockData.push(row)
  }
  
  return {
    list: mockData,
    total: table.rows,
    page,
    pageSize
  }
}

// 模拟执行SQL
export const mockExecuteSQL = async (dataSourceId: string, sql: string) => {
  await mockDelay()
  
  const dataSource = mockDataSources.find(ds => ds.id === dataSourceId)
  if (!dataSource) {
    throw new Error('数据源不存在')
  }
  
  // 模拟SQL执行结果
  const result = {
    success: true,
    message: 'SQL执行成功',
    data: [
      { id: 1, name: '示例数据1', value: '100' },
      { id: 2, name: '示例数据2', value: '200' },
      { id: 3, name: '示例数据3', value: '300' }
    ],
    columns: [
      { name: 'id', type: 'int' },
      { name: 'name', type: 'varchar' },
      { name: 'value', type: 'varchar' }
    ],
    affectedRows: 3,
    executionTime: Math.floor(Math.random() * 100) + 10 // 10-110ms
  }
  
  return result
}

// 模拟获取数据源类型
export const mockGetDataSourceTypes = async () => {
  await mockDelay()
  
  const types = [
    { label: 'MySQL', value: 'mysql', defaultPort: 3306 },
    { label: 'PostgreSQL', value: 'postgresql', defaultPort: 5432 },
    { label: 'SQL Server', value: 'sqlserver', defaultPort: 1433 },
    { label: 'Oracle', value: 'oracle', defaultPort: 1521 },
    { label: 'MongoDB', value: 'mongodb', defaultPort: 27017 },
    { label: 'Redis', value: 'redis', defaultPort: 6379 }
  ]
  
  return types
}

// 模拟获取数据源统计
export const mockGetDataSourceStats = async () => {
  await mockDelay()
  
  const stats = {
    total: mockDataSources.length,
    connected: mockDataSources.filter(ds => ds.status === 'connected').length,
    disconnected: mockDataSources.filter(ds => ds.status === 'disconnected').length,
    types: {
      mysql: mockDataSources.filter(ds => ds.type === 'mysql').length,
      postgresql: mockDataSources.filter(ds => ds.type === 'postgresql').length,
      redis: mockDataSources.filter(ds => ds.type === 'redis').length,
      mongodb: mockDataSources.filter(ds => ds.type === 'mongodb').length
    }
  }
  
  return stats
}
