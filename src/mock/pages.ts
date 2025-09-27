import { createMockResponse, createErrorResponse, mockDelay, mockDataGenerator } from './index'

// 模拟页面数据
const mockPages = [
  {
    id: '1',
    name: '首页',
    title: '欢迎来到低代码平台',
    description: '平台首页，展示系统概览和快速入口',
    path: '/',
    status: 'published',
    layout: 'default',
    elements: [
      {
        id: 'element_1',
        type: 'text',
        content: '欢迎使用低代码平台',
        style: {
          fontSize: '24px',
          fontWeight: 'bold',
          color: '#303133',
          textAlign: 'center',
          margin: '20px 0'
        },
        position: { x: 100, y: 50, width: 400, height: 40 }
      },
      {
        id: 'element_2',
        type: 'button',
        content: '开始使用',
        style: {
          backgroundColor: '#409eff',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          padding: '10px 20px',
          cursor: 'pointer'
        },
        position: { x: 200, y: 120, width: 120, height: 40 }
      }
    ],
    settings: {
      backgroundColor: '#ffffff',
      backgroundImage: '',
      metaTitle: '低代码平台 - 首页',
      metaDescription: '基于Vue3和Element Plus的低代码开发平台',
      metaKeywords: '低代码,平台,开发,Vue3,Element Plus'
    },
    createTime: '2024-01-01 10:00:00',
    updateTime: '2024-01-15 14:30:00'
  },
  {
    id: '2',
    name: '关于我们',
    title: '关于我们 - 低代码平台',
    description: '介绍平台的发展历程和团队信息',
    path: '/about',
    status: 'published',
    layout: 'default',
    elements: [
      {
        id: 'element_3',
        type: 'text',
        content: '关于我们',
        style: {
          fontSize: '28px',
          fontWeight: 'bold',
          color: '#303133',
          textAlign: 'center',
          margin: '30px 0'
        },
        position: { x: 100, y: 50, width: 400, height: 50 }
      },
      {
        id: 'element_4',
        type: 'text',
        content: '我们致力于为企业提供高效的低代码开发解决方案，帮助开发者快速构建企业级应用。',
        style: {
          fontSize: '16px',
          color: '#606266',
          lineHeight: '1.6',
          textAlign: 'left',
          margin: '20px 0'
        },
        position: { x: 100, y: 120, width: 600, height: 100 }
      }
    ],
    settings: {
      backgroundColor: '#ffffff',
      backgroundImage: '',
      metaTitle: '关于我们 - 低代码平台',
      metaDescription: '了解低代码平台的发展历程和团队信息',
      metaKeywords: '关于我们,团队,发展历程'
    },
    createTime: '2024-01-02 14:30:00',
    updateTime: '2024-01-14 09:15:00'
  },
  {
    id: '3',
    name: '产品展示',
    title: '产品展示 - 低代码平台',
    description: '展示平台的核心功能和特色',
    path: '/products',
    status: 'draft',
    layout: 'default',
    elements: [
      {
        id: 'element_5',
        type: 'text',
        content: '产品展示',
        style: {
          fontSize: '28px',
          fontWeight: 'bold',
          color: '#303133',
          textAlign: 'center',
          margin: '30px 0'
        },
        position: { x: 100, y: 50, width: 400, height: 50 }
      },
      {
        id: 'element_6',
        type: 'card',
        content: {
          title: '可视化设计',
          description: '拖拽式页面设计，所见即所得'
        },
        style: {
          border: '1px solid #e4e7ed',
          borderRadius: '8px',
          padding: '20px',
          backgroundColor: '#fff',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        },
        position: { x: 100, y: 120, width: 300, height: 150 }
      }
    ],
    settings: {
      backgroundColor: '#ffffff',
      backgroundImage: '',
      metaTitle: '产品展示 - 低代码平台',
      metaDescription: '了解低代码平台的核心功能和特色',
      metaKeywords: '产品展示,功能,特色'
    },
    createTime: '2024-01-03 09:15:00',
    updateTime: '2024-01-13 16:45:00'
  }
]

// 模拟页面模板
const mockTemplates = [
  {
    id: 'template_1',
    name: '企业官网模板',
    description: '适合企业官网的页面模板',
    category: 'business',
    thumbnail: 'https://via.placeholder.com/300x200',
    elements: [
      {
        id: 'tpl_element_1',
        type: 'header',
        content: '企业官网',
        style: {
          backgroundColor: '#409eff',
          color: '#fff',
          padding: '20px',
          textAlign: 'center'
        }
      },
      {
        id: 'tpl_element_2',
        type: 'content',
        content: '欢迎访问我们的企业官网',
        style: {
          padding: '40px 20px',
          textAlign: 'center',
          fontSize: '18px'
        }
      }
    ],
    createTime: '2024-01-01 10:00:00'
  },
  {
    id: 'template_2',
    name: '产品展示模板',
    description: '适合产品展示的页面模板',
    category: 'product',
    thumbnail: 'https://via.placeholder.com/300x200',
    elements: [
      {
        id: 'tpl_element_3',
        type: 'header',
        content: '产品展示',
        style: {
          backgroundColor: '#67c23a',
          color: '#fff',
          padding: '20px',
          textAlign: 'center'
        }
      },
      {
        id: 'tpl_element_4',
        type: 'gallery',
        content: '产品图片展示',
        style: {
          padding: '20px',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '20px'
        }
      }
    ],
    createTime: '2024-01-02 14:30:00'
  }
]

// 模拟获取页面列表
export const mockGetPageList = async (params: any) => {
  await mockDelay()
  
  const { page = 1, pageSize = 10, keyword = '', status = '' } = params
  
  // 模拟搜索和筛选
  let filteredPages = mockPages
  if (keyword) {
    filteredPages = filteredPages.filter(page => 
      page.name.includes(keyword) || 
      page.title.includes(keyword) ||
      page.description.includes(keyword)
    )
  }
  if (status) {
    filteredPages = filteredPages.filter(page => 
      page.status === status
    )
  }
  
  // 模拟分页
  const start = (page - 1) * pageSize
  const end = start + pageSize
  const list = filteredPages.slice(start, end)
  
  return {
    list,
    total: filteredPages.length,
    page,
    pageSize
  }
}

// 模拟获取页面详情
export const mockGetPageDetail = async (id: string) => {
  await mockDelay()
  
  const page = mockPages.find(p => p.id === id)
  if (!page) {
    throw new Error('页面不存在')
  }
  
  return page
}

// 模拟创建页面
export const mockCreatePage = async (pageData: any) => {
  await mockDelay()
  
  const newPage = {
    id: mockDataGenerator.id(),
    name: pageData.name || '未命名页面',
    title: pageData.title || '页面标题',
    description: pageData.description || '页面描述',
    path: pageData.path || `/${mockDataGenerator.string(8)}`,
    status: 'draft',
    layout: pageData.layout || 'default',
    elements: pageData.elements || [],
    settings: {
      backgroundColor: '#ffffff',
      backgroundImage: '',
      metaTitle: pageData.title || '页面标题',
      metaDescription: pageData.description || '页面描述',
      metaKeywords: '',
      ...pageData.settings
    },
    createTime: new Date().toLocaleString('zh-CN'),
    updateTime: new Date().toLocaleString('zh-CN')
  }
  
  mockPages.push(newPage)
  return newPage
}

// 模拟更新页面
export const mockUpdatePage = async (id: string, pageData: any) => {
  await mockDelay()
  
  const index = mockPages.findIndex(p => p.id === id)
  if (index === -1) {
    throw new Error('页面不存在')
  }
  
  mockPages[index] = {
    ...mockPages[index],
    ...pageData,
    updateTime: new Date().toLocaleString('zh-CN')
  }
  
  return mockPages[index]
}

// 模拟删除页面
export const mockDeletePage = async (id: string) => {
  await mockDelay()
  
  const index = mockPages.findIndex(p => p.id === id)
  if (index === -1) {
    throw new Error('页面不存在')
  }
  
  mockPages.splice(index, 1)
  return true
}

// 模拟发布页面
export const mockPublishPage = async (id: string) => {
  await mockDelay()
  
  const page = mockPages.find(p => p.id === id)
  if (!page) {
    throw new Error('页面不存在')
  }
  
  page.status = 'published'
  page.updateTime = new Date().toLocaleString('zh-CN')
  
  return page
}

// 模拟下架页面
export const mockUnpublishPage = async (id: string) => {
  await mockDelay()
  
  const page = mockPages.find(p => p.id === id)
  if (!page) {
    throw new Error('页面不存在')
  }
  
  page.status = 'draft'
  page.updateTime = new Date().toLocaleString('zh-CN')
  
  return page
}

// 模拟复制页面
export const mockCopyPage = async (id: string) => {
  await mockDelay()
  
  const originalPage = mockPages.find(p => p.id === id)
  if (!originalPage) {
    throw new Error('页面不存在')
  }
  
  const newPage = {
    ...originalPage,
    id: mockDataGenerator.id(),
    name: originalPage.name + ' - 副本',
    path: originalPage.path + '-copy',
    status: 'draft',
    createTime: new Date().toLocaleString('zh-CN'),
    updateTime: new Date().toLocaleString('zh-CN')
  }
  
  mockPages.push(newPage)
  return newPage
}

// 模拟获取页面模板列表
export const mockGetPageTemplates = async (params: any) => {
  await mockDelay()
  
  const { page = 1, pageSize = 10, category = '' } = params
  
  // 模拟筛选
  let filteredTemplates = mockTemplates
  if (category) {
    filteredTemplates = filteredTemplates.filter(template => 
      template.category === category
    )
  }
  
  // 模拟分页
  const start = (page - 1) * pageSize
  const end = start + pageSize
  const list = filteredTemplates.slice(start, end)
  
  return {
    list,
    total: filteredTemplates.length,
    page,
    pageSize
  }
}

// 模拟使用模板创建页面
export const mockCreatePageFromTemplate = async (templateId: string, pageData: any) => {
  await mockDelay()
  
  const template = mockTemplates.find(t => t.id === templateId)
  if (!template) {
    throw new Error('模板不存在')
  }
  
  const newPage = {
    id: mockDataGenerator.id(),
    name: pageData.name || template.name,
    title: pageData.title || template.name,
    description: pageData.description || template.description,
    path: pageData.path || `/${mockDataGenerator.string(8)}`,
    status: 'draft',
    layout: 'default',
    elements: template.elements.map(element => ({
      ...element,
      id: mockDataGenerator.id()
    })),
    settings: {
      backgroundColor: '#ffffff',
      backgroundImage: '',
      metaTitle: pageData.title || template.name,
      metaDescription: pageData.description || template.description,
      metaKeywords: '',
      ...pageData.settings
    },
    createTime: new Date().toLocaleString('zh-CN'),
    updateTime: new Date().toLocaleString('zh-CN')
  }
  
  mockPages.push(newPage)
  return newPage
}

// 模拟获取页面统计
export const mockGetPageStats = async () => {
  await mockDelay()
  
  const stats = {
    totalPages: mockPages.length,
    publishedPages: mockPages.filter(p => p.status === 'published').length,
    draftPages: mockPages.filter(p => p.status === 'draft').length,
    totalTemplates: mockTemplates.length,
    recentPages: mockPages
      .sort((a, b) => new Date(b.updateTime).getTime() - new Date(a.updateTime).getTime())
      .slice(0, 5)
  }
  
  return stats
}

// 模拟获取页面元素类型
export const mockGetPageElementTypes = async () => {
  await mockDelay()
  
  const elementTypes = [
    { label: '文本', value: 'text', icon: 'Document' },
    { label: '图片', value: 'image', icon: 'Picture' },
    { label: '按钮', value: 'button', icon: 'SwitchButton' },
    { label: '卡片', value: 'card', icon: 'Grid' },
    { label: '表格', value: 'table', icon: 'Grid' },
    { label: '表单', value: 'form', icon: 'Edit' },
    { label: '视频', value: 'video', icon: 'VideoPlay' },
    { label: '音频', value: 'audio', icon: 'Headphone' }
  ]
  
  return elementTypes
}

// 模拟预览页面
export const mockPreviewPage = async (id: string) => {
  await mockDelay()
  
  const page = mockPages.find(p => p.id === id)
  if (!page) {
    throw new Error('页面不存在')
  }
  
  return {
    page,
    previewUrl: `/preview/${id}`,
    message: '页面预览已生成'
  }
}
