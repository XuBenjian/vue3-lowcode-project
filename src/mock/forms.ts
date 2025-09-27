import { createMockResponse, createErrorResponse, mockDelay, mockDataGenerator } from './index'

// 模拟表单数据
const mockForms = [
  {
    id: '1',
    name: '用户注册表单',
    description: '用户注册信息收集表单',
    status: 'published',
    fields: [
      {
        id: 'field_1',
        name: 'username',
        label: '用户名',
        type: 'input',
        required: true,
        placeholder: '请输入用户名',
        validation: 'minLength:3,maxLength:20'
      },
      {
        id: 'field_2',
        name: 'email',
        label: '邮箱',
        type: 'input',
        required: true,
        placeholder: '请输入邮箱',
        validation: 'email'
      },
      {
        id: 'field_3',
        name: 'phone',
        label: '手机号',
        type: 'input',
        required: true,
        placeholder: '请输入手机号',
        validation: 'phone'
      }
    ],
    settings: {
      submitText: '提交',
      resetText: '重置',
      showReset: true,
      layout: 'vertical'
    },
    createTime: '2024-01-01 10:00:00',
    updateTime: '2024-01-15 14:30:00'
  },
  {
    id: '2',
    name: '产品反馈表单',
    description: '收集用户对产品的反馈意见',
    status: 'draft',
    fields: [
      {
        id: 'field_4',
        name: 'rating',
        label: '评分',
        type: 'radio',
        required: true,
        options: [
          { label: '非常满意', value: '5' },
          { label: '满意', value: '4' },
          { label: '一般', value: '3' },
          { label: '不满意', value: '2' },
          { label: '非常不满意', value: '1' }
        ]
      },
      {
        id: 'field_5',
        name: 'feedback',
        label: '反馈内容',
        type: 'textarea',
        required: true,
        placeholder: '请输入您的反馈意见',
        validation: 'minLength:10,maxLength:500'
      },
      {
        id: 'field_6',
        name: 'contact',
        label: '联系方式',
        type: 'input',
        required: false,
        placeholder: '请输入联系方式（可选）'
      }
    ],
    settings: {
      submitText: '提交反馈',
      resetText: '清空',
      showReset: true,
      layout: 'vertical'
    },
    createTime: '2024-01-02 14:30:00',
    updateTime: '2024-01-14 09:15:00'
  },
  {
    id: '3',
    name: '联系表单',
    description: '网站联系表单',
    status: 'published',
    fields: [
      {
        id: 'field_7',
        name: 'name',
        label: '姓名',
        type: 'input',
        required: true,
        placeholder: '请输入您的姓名'
      },
      {
        id: 'field_8',
        name: 'email',
        label: '邮箱',
        type: 'input',
        required: true,
        placeholder: '请输入邮箱地址',
        validation: 'email'
      },
      {
        id: 'field_9',
        name: 'subject',
        label: '主题',
        type: 'select',
        required: true,
        options: [
          { label: '产品咨询', value: 'product' },
          { label: '技术支持', value: 'support' },
          { label: '商务合作', value: 'business' },
          { label: '其他', value: 'other' }
        ]
      },
      {
        id: 'field_10',
        name: 'message',
        label: '留言内容',
        type: 'textarea',
        required: true,
        placeholder: '请输入留言内容',
        validation: 'minLength:10,maxLength:1000'
      }
    ],
    settings: {
      submitText: '发送消息',
      resetText: '重置',
      showReset: true,
      layout: 'vertical'
    },
    createTime: '2024-01-03 09:15:00',
    updateTime: '2024-01-13 16:45:00'
  }
]

// 模拟表单提交数据
const mockFormSubmissions = [
  {
    id: '1',
    formId: '1',
    data: {
      username: 'testuser',
      email: 'test@example.com',
      phone: '13800138000'
    },
    submitTime: '2024-01-15 14:30:00',
    ip: '192.168.1.100',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
  },
  {
    id: '2',
    formId: '1',
    data: {
      username: 'admin',
      email: 'admin@example.com',
      phone: '13800138001'
    },
    submitTime: '2024-01-15 13:20:00',
    ip: '192.168.1.101',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
  }
]

// 模拟获取表单列表
export const mockGetFormList = async (params: any) => {
  await mockDelay()
  
  const { page = 1, pageSize = 10, keyword = '', status = '' } = params
  
  // 模拟搜索和筛选
  let filteredForms = mockForms
  if (keyword) {
    filteredForms = filteredForms.filter(form => 
      form.name.includes(keyword) || 
      form.description.includes(keyword)
    )
  }
  if (status) {
    filteredForms = filteredForms.filter(form => 
      form.status === status
    )
  }
  
  // 模拟分页
  const start = (page - 1) * pageSize
  const end = start + pageSize
  const list = filteredForms.slice(start, end)
  
  return {
    list,
    total: filteredForms.length,
    page,
    pageSize
  }
}

// 模拟获取表单详情
export const mockGetFormDetail = async (id: string) => {
  await mockDelay()
  
  const form = mockForms.find(f => f.id === id)
  if (!form) {
    throw new Error('表单不存在')
  }
  
  return form
}

// 模拟创建表单
export const mockCreateForm = async (formData: any) => {
  await mockDelay()
  
  const newForm = {
    id: mockDataGenerator.id(),
    name: formData.name || '未命名表单',
    description: formData.description || '表单描述',
    status: 'draft',
    fields: formData.fields || [],
    settings: {
      submitText: '提交',
      resetText: '重置',
      showReset: true,
      layout: 'vertical',
      ...formData.settings
    },
    createTime: new Date().toLocaleString('zh-CN'),
    updateTime: new Date().toLocaleString('zh-CN')
  }
  
  mockForms.push(newForm)
  return newForm
}

// 模拟更新表单
export const mockUpdateForm = async (id: string, formData: any) => {
  await mockDelay()
  
  const index = mockForms.findIndex(f => f.id === id)
  if (index === -1) {
    throw new Error('表单不存在')
  }
  
  mockForms[index] = {
    ...mockForms[index],
    ...formData,
    updateTime: new Date().toLocaleString('zh-CN')
  }
  
  return mockForms[index]
}

// 模拟删除表单
export const mockDeleteForm = async (id: string) => {
  await mockDelay()
  
  const index = mockForms.findIndex(f => f.id === id)
  if (index === -1) {
    throw new Error('表单不存在')
  }
  
  mockForms.splice(index, 1)
  return true
}

// 模拟发布表单
export const mockPublishForm = async (id: string) => {
  await mockDelay()
  
  const form = mockForms.find(f => f.id === id)
  if (!form) {
    throw new Error('表单不存在')
  }
  
  form.status = 'published'
  form.updateTime = new Date().toLocaleString('zh-CN')
  
  return form
}

// 模拟下架表单
export const mockUnpublishForm = async (id: string) => {
  await mockDelay()
  
  const form = mockForms.find(f => f.id === id)
  if (!form) {
    throw new Error('表单不存在')
  }
  
  form.status = 'draft'
  form.updateTime = new Date().toLocaleString('zh-CN')
  
  return form
}

// 模拟提交表单
export const mockSubmitForm = async (formId: string, formData: any) => {
  await mockDelay()
  
  const form = mockForms.find(f => f.id === formId)
  if (!form) {
    throw new Error('表单不存在')
  }
  
  if (form.status !== 'published') {
    throw new Error('表单未发布')
  }
  
  // 验证必填字段
  const requiredFields = form.fields.filter(field => field.required)
  for (const field of requiredFields) {
    if (!formData[field.name]) {
      throw new Error(`${field.label}是必填项`)
    }
  }
  
  // 保存提交数据
  const submission = {
    id: mockDataGenerator.id(),
    formId,
    data: formData,
    submitTime: new Date().toLocaleString('zh-CN'),
    ip: mockDataGenerator.ip(),
    userAgent: navigator.userAgent
  }
  
  mockFormSubmissions.push(submission)
  return submission
}

// 模拟获取表单提交记录
export const mockGetFormSubmissions = async (formId: string, params: any) => {
  await mockDelay()
  
  const { page = 1, pageSize = 10 } = params
  
  const submissions = mockFormSubmissions.filter(s => s.formId === formId)
  
  // 模拟分页
  const start = (page - 1) * pageSize
  const end = start + pageSize
  const list = submissions.slice(start, end)
  
  return {
    list,
    total: submissions.length,
    page,
    pageSize
  }
}

// 模拟获取表单统计
export const mockGetFormStats = async (formId: string) => {
  await mockDelay()
  
  const form = mockForms.find(f => f.id === formId)
  if (!form) {
    throw new Error('表单不存在')
  }
  
  const submissions = mockFormSubmissions.filter(s => s.formId === formId)
  
  const stats = {
    totalSubmissions: submissions.length,
    todaySubmissions: submissions.filter(s => 
      s.submitTime.startsWith(new Date().toISOString().split('T')[0])
    ).length,
    fieldStats: form.fields.map(field => ({
      fieldName: field.name,
      fieldLabel: field.label,
      fieldType: field.type,
      totalResponses: submissions.length,
      emptyResponses: submissions.filter(s => !s.data[field.name]).length
    }))
  }
  
  return stats
}

// 模拟导出表单数据
export const mockExportFormData = async (formId: string, format: string = 'excel') => {
  await mockDelay()
  
  const form = mockForms.find(f => f.id === formId)
  if (!form) {
    throw new Error('表单不存在')
  }
  
  const submissions = mockFormSubmissions.filter(s => s.formId === formId)
  
  // 模拟导出文件
  const fileName = `${form.name}_${new Date().toISOString().split('T')[0]}.${format}`
  const fileSize = Math.floor(Math.random() * 1000) + 100 // 100-1100KB
  
  return {
    fileName,
    fileSize,
    downloadUrl: `/api/forms/${formId}/export?format=${format}`,
    message: '导出文件已生成，请点击下载'
  }
}

// 模拟获取表单字段类型
export const mockGetFormFieldTypes = async () => {
  await mockDelay()
  
  const fieldTypes = [
    { label: '输入框', value: 'input', icon: 'Edit' },
    { label: '文本域', value: 'textarea', icon: 'Document' },
    { label: '下拉选择', value: 'select', icon: 'ArrowDown' },
    { label: '单选框', value: 'radio', icon: 'CircleCheck' },
    { label: '复选框', value: 'checkbox', icon: 'Select' },
    { label: '日期选择', value: 'date', icon: 'Calendar' },
    { label: '数字输入', value: 'number', icon: 'Calculator' },
    { label: '开关', value: 'switch', icon: 'Switch' }
  ]
  
  return fieldTypes
}

// 模拟获取表单统计概览
export const mockGetFormOverview = async () => {
  await mockDelay()
  
  const overview = {
    totalForms: mockForms.length,
    publishedForms: mockForms.filter(f => f.status === 'published').length,
    draftForms: mockForms.filter(f => f.status === 'draft').length,
    totalSubmissions: mockFormSubmissions.length,
    todaySubmissions: mockFormSubmissions.filter(s => 
      s.submitTime.startsWith(new Date().toISOString().split('T')[0])
    ).length,
    recentForms: mockForms
      .sort((a, b) => new Date(b.updateTime).getTime() - new Date(a.updateTime).getTime())
      .slice(0, 5)
  }
  
  return overview
}
