import { createMockResponse, createErrorResponse, mockDelay, mockDataGenerator } from './index'

// 模拟组件数据
const mockComponents = [
  {
    id: '1',
    name: '按钮组件',
    description: '常用的按钮组件，支持多种样式和状态',
    category: 'basic',
    version: '1.0.0',
    status: 'active',
    preview: '<button style="padding: 8px 16px; background: #409eff; color: white; border: none; border-radius: 4px;">按钮</button>',
    props: {
      type: { type: 'string', default: 'primary', options: ['primary', 'success', 'warning', 'danger'] },
      size: { type: 'string', default: 'medium', options: ['large', 'medium', 'small'] },
      disabled: { type: 'boolean', default: false },
      loading: { type: 'boolean', default: false }
    },
    events: ['click'],
    slots: ['default'],
    createTime: '2024-01-01 10:00:00',
    updateTime: '2024-01-15 14:30:00'
  },
  {
    id: '2',
    name: '输入框组件',
    description: '文本输入框，支持多种类型和验证',
    category: 'form',
    version: '1.2.0',
    status: 'active',
    preview: '<input style="padding: 8px 12px; border: 1px solid #dcdfe6; border-radius: 4px; width: 200px;" placeholder="请输入内容">',
    props: {
      type: { type: 'string', default: 'text', options: ['text', 'password', 'email', 'number'] },
      placeholder: { type: 'string', default: '请输入内容' },
      disabled: { type: 'boolean', default: false },
      clearable: { type: 'boolean', default: false }
    },
    events: ['input', 'change', 'focus', 'blur'],
    slots: [],
    createTime: '2024-01-02 14:30:00',
    updateTime: '2024-01-14 09:15:00'
  },
  {
    id: '3',
    name: '表格组件',
    description: '数据表格，支持排序、筛选、分页等功能',
    category: 'data',
    version: '2.1.0',
    status: 'active',
    preview: '<table style="border-collapse: collapse; width: 100%;"><tr><th style="border: 1px solid #ddd; padding: 8px;">列1</th><th style="border: 1px solid #ddd; padding: 8px;">列2</th></tr><tr><td style="border: 1px solid #ddd; padding: 8px;">数据1</td><td style="border: 1px solid #ddd; padding: 8px;">数据2</td></tr></table>',
    props: {
      data: { type: 'array', default: [] },
      columns: { type: 'array', default: [] },
      stripe: { type: 'boolean', default: true },
      border: { type: 'boolean', default: true }
    },
    events: ['selection-change', 'sort-change', 'filter-change'],
    slots: ['default'],
    createTime: '2024-01-03 09:15:00',
    updateTime: '2024-01-13 16:45:00'
  },
  {
    id: '4',
    name: '卡片组件',
    description: '信息卡片，用于展示结构化内容',
    category: 'data',
    version: '1.5.0',
    status: 'draft',
    preview: '<div style="border: 1px solid #e4e7ed; border-radius: 8px; padding: 16px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);"><h3 style="margin: 0 0 8px 0;">标题</h3><p style="margin: 0; color: #666;">内容描述</p></div>',
    props: {
      header: { type: 'string', default: '' },
      shadow: { type: 'string', default: 'always', options: ['always', 'hover', 'never'] },
      bodyStyle: { type: 'object', default: {} }
    },
    events: [],
    slots: ['header', 'default'],
    createTime: '2024-01-04 11:20:00',
    updateTime: '2024-01-12 11:20:00'
  },
  {
    id: '5',
    name: '导航菜单',
    description: '侧边栏导航菜单组件',
    category: 'navigation',
    version: '1.3.0',
    status: 'active',
    preview: '<div style="background: #304156; color: white; padding: 12px; border-radius: 4px; width: 150px;"><div style="padding: 8px 0; border-bottom: 1px solid #3a4a5c;">菜单项1</div><div style="padding: 8px 0;">菜单项2</div></div>',
    props: {
      mode: { type: 'string', default: 'vertical', options: ['horizontal', 'vertical'] },
      collapse: { type: 'boolean', default: false },
      backgroundColor: { type: 'string', default: '#304156' }
    },
    events: ['select'],
    slots: ['default'],
    createTime: '2024-01-05 15:30:00',
    updateTime: '2024-01-11 15:30:00'
  },
  {
    id: '6',
    name: '消息提示',
    description: '全局消息提示组件',
    category: 'feedback',
    version: '1.1.0',
    status: 'active',
    preview: '<div style="background: #f0f9ff; border: 1px solid #409eff; color: #409eff; padding: 8px 12px; border-radius: 4px; display: inline-block;">消息提示</div>',
    props: {
      type: { type: 'string', default: 'info', options: ['success', 'warning', 'info', 'error'] },
      message: { type: 'string', default: '' },
      duration: { type: 'number', default: 3000 },
      showClose: { type: 'boolean', default: true }
    },
    events: ['close'],
    slots: [],
    createTime: '2024-01-06 10:15:00',
    updateTime: '2024-01-10 10:15:00'
  }
]

// 模拟获取组件列表
export const mockGetComponentList = async (params: any) => {
  await mockDelay()
  
  const { page = 1, pageSize = 10, keyword = '', category = '' } = params
  
  // 模拟搜索和筛选
  let filteredComponents = mockComponents
  if (keyword) {
    filteredComponents = filteredComponents.filter(component => 
      component.name.includes(keyword) || 
      component.description.includes(keyword)
    )
  }
  if (category) {
    filteredComponents = filteredComponents.filter(component => 
      component.category === category
    )
  }
  
  // 模拟分页
  const start = (page - 1) * pageSize
  const end = start + pageSize
  const list = filteredComponents.slice(start, end)
  
  return {
    list,
    total: filteredComponents.length,
    page,
    pageSize
  }
}

// 模拟获取组件详情
export const mockGetComponentDetail = async (id: string) => {
  await mockDelay()
  
  const component = mockComponents.find(c => c.id === id)
  if (!component) {
    throw new Error('组件不存在')
  }
  
  return component
}

// 模拟创建组件
export const mockCreateComponent = async (componentData: any) => {
  await mockDelay()
  
  const newComponent = {
    id: mockDataGenerator.id(),
    name: componentData.name || mockDataGenerator.string(8),
    description: componentData.description || '组件描述',
    category: componentData.category || 'basic',
    version: '1.0.0',
    status: 'draft',
    preview: componentData.preview || '<div>组件预览</div>',
    props: componentData.props || {},
    events: componentData.events || [],
    slots: componentData.slots || [],
    createTime: new Date().toLocaleString('zh-CN'),
    updateTime: new Date().toLocaleString('zh-CN')
  }
  
  mockComponents.push(newComponent)
  return newComponent
}

// 模拟更新组件
export const mockUpdateComponent = async (id: string, componentData: any) => {
  await mockDelay()
  
  const index = mockComponents.findIndex(c => c.id === id)
  if (index === -1) {
    throw new Error('组件不存在')
  }
  
  mockComponents[index] = {
    ...mockComponents[index],
    ...componentData,
    updateTime: new Date().toLocaleString('zh-CN')
  }
  
  return mockComponents[index]
}

// 模拟删除组件
export const mockDeleteComponent = async (id: string) => {
  await mockDelay()
  
  const index = mockComponents.findIndex(c => c.id === id)
  if (index === -1) {
    throw new Error('组件不存在')
  }
  
  mockComponents.splice(index, 1)
  return true
}

// 模拟批量删除组件
export const mockBatchDeleteComponents = async (ids: string[]) => {
  await mockDelay()
  
  ids.forEach(id => {
    const index = mockComponents.findIndex(c => c.id === id)
    if (index !== -1) {
      mockComponents.splice(index, 1)
    }
  })
  
  return true
}

// 模拟发布组件
export const mockPublishComponent = async (id: string) => {
  await mockDelay()
  
  const component = mockComponents.find(c => c.id === id)
  if (!component) {
    throw new Error('组件不存在')
  }
  
  component.status = 'active'
  component.updateTime = new Date().toLocaleString('zh-CN')
  
  return component
}

// 模拟下架组件
export const mockUnpublishComponent = async (id: string) => {
  await mockDelay()
  
  const component = mockComponents.find(c => c.id === id)
  if (!component) {
    throw new Error('组件不存在')
  }
  
  component.status = 'inactive'
  component.updateTime = new Date().toLocaleString('zh-CN')
  
  return component
}

// 模拟获取组件分类
export const mockGetComponentCategories = async () => {
  await mockDelay()
  
  const categories = [
    { label: '基础组件', value: 'basic' },
    { label: '表单组件', value: 'form' },
    { label: '数据展示', value: 'data' },
    { label: '导航组件', value: 'navigation' },
    { label: '反馈组件', value: 'feedback' },
    { label: '其他组件', value: 'other' }
  ]
  
  return categories
}

// 模拟获取组件统计
export const mockGetComponentStats = async () => {
  await mockDelay()
  
  const stats = {
    total: mockComponents.length,
    active: mockComponents.filter(c => c.status === 'active').length,
    draft: mockComponents.filter(c => c.status === 'draft').length,
    inactive: mockComponents.filter(c => c.status === 'inactive').length,
    categories: {
      basic: mockComponents.filter(c => c.category === 'basic').length,
      form: mockComponents.filter(c => c.category === 'form').length,
      data: mockComponents.filter(c => c.category === 'data').length,
      navigation: mockComponents.filter(c => c.category === 'navigation').length,
      feedback: mockComponents.filter(c => c.category === 'feedback').length,
      other: mockComponents.filter(c => c.category === 'other').length
    }
  }
  
  return stats
}
