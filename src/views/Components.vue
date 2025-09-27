<template>
  <div class="components-page">
    <div class="page-header">
      <div class="header-left">
        <h1 class="page-title">组件库</h1>
        <p class="page-subtitle">管理和配置可复用的组件</p>
      </div>
      <div class="header-right">
        <el-button type="primary" @click="showAddDialog = true">
          <el-icon><Plus /></el-icon>
          添加组件
        </el-button>
      </div>
    </div>
    
    <!-- 搜索和筛选 -->
    <div class="filter-section">
      <div class="filter-left">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索组件..."
          prefix-icon="Search"
          clearable
          style="width: 300px"
          @input="handleSearch"
        />
        <el-select
          v-model="selectedCategory"
          placeholder="选择分类"
          clearable
          style="width: 150px; margin-left: 12px"
          @change="handleFilter"
        >
          <el-option
            v-for="category in categories"
            :key="category.value"
            :label="category.label"
            :value="category.value"
          />
        </el-select>
      </div>
      <div class="filter-right">
        <el-button-group>
          <el-button
            :type="viewMode === 'grid' ? 'primary' : ''"
            @click="viewMode = 'grid'"
          >
            <el-icon><Grid /></el-icon>
          </el-button>
          <el-button
            :type="viewMode === 'list' ? 'primary' : ''"
            @click="viewMode = 'list'"
          >
            <el-icon><List /></el-icon>
          </el-button>
        </el-button-group>
      </div>
    </div>
    
    <!-- 组件列表 -->
    <div class="components-content">
      <div v-if="viewMode === 'grid'" class="components-grid">
        <div
          v-for="component in filteredComponents"
          :key="component.id"
          class="component-card"
          @click="selectComponent(component)"
        >
          <div class="component-preview">
            <div class="preview-content" v-html="component.preview" @click="previewComponent(component)"></div>
          </div>
          <div class="component-info">
            <div class="component-name">{{ component.name }}</div>
            <div class="component-desc">{{ component.description }}</div>
            <div class="component-meta">
              <span class="component-category">{{ component.category }}</span>
              <span class="component-version">v{{ component.version }}</span>
            </div>
          </div>
          <div class="component-actions">
            <el-button size="small" @click.stop="editComponent(component)">
              编辑
            </el-button>
            <el-button size="small" type="primary" @click.stop="useComponent(component)">
              使用
            </el-button>
          </div>
        </div>
      </div>
      
      <div v-else class="components-list">
        <el-table :data="filteredComponents" style="width: 100%">
          <el-table-column prop="name" label="组件名称" width="200">
            <template #default="{ row }">
              <div class="component-name-cell">
                <div class="preview-icon" v-html="row.preview"></div>
                <span>{{ row.name }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="description" label="描述" />
          <el-table-column prop="category" label="分类" width="120" />
          <el-table-column prop="version" label="版本" width="80" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="getStatusType(row.status)">
                {{ getStatusText(row.status) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="updateTime" label="更新时间" width="160" />
          <el-table-column label="操作" width="180" fixed="right">
            <template #default="{ row }">
              <el-button size="small" @click="editComponent(row)">编辑</el-button>
              <el-button size="small" type="primary" @click="useComponent(row)">使用</el-button>
              <el-button size="small" type="danger" @click="deleteComponent(row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
    
    <!-- 添加组件对话框 -->
    <el-dialog
      v-model="showAddDialog"
      title="添加组件"
      width="600px"
      @close="resetForm"
    >
      <el-form
        ref="formRef"
        :model="componentForm"
        :rules="formRules"
        label-width="80px"
      >
        <el-form-item label="组件名称" prop="name">
          <el-input v-model="componentForm.name" placeholder="请输入组件名称" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input
            v-model="componentForm.description"
            type="textarea"
            placeholder="请输入组件描述"
          />
        </el-form-item>
        <el-form-item label="分类" prop="category">
          <el-select v-model="componentForm.category" placeholder="请选择分类">
            <el-option
              v-for="category in categories"
              :key="category.value"
              :label="category.label"
              :value="category.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="预览代码" prop="preview">
          <el-input
            v-model="componentForm.preview"
            type="textarea"
            :rows="4"
            placeholder="请输入预览HTML代码"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="handleAdd">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'

// 响应式数据
const searchKeyword = ref('')
const selectedCategory = ref('')
const viewMode = ref<'grid' | 'list'>('grid')
const showAddDialog = ref(false)
const formRef = ref<FormInstance>()

// 组件表单
const componentForm = ref({
  name: '',
  description: '',
  category: '',
  preview: ''
})

// 表单验证规则
const formRules: FormRules = {
  name: [
    { required: true, message: '请输入组件名称', trigger: 'blur' }
  ],
  description: [
    { required: true, message: '请输入组件描述', trigger: 'blur' }
  ],
  category: [
    { required: true, message: '请选择分类', trigger: 'change' }
  ],
  preview: [
    { required: true, message: '请输入预览代码', trigger: 'blur' }
  ]
}

// 分类选项
const categories = ref([
  { label: '基础组件', value: 'basic' },
  { label: '表单组件', value: 'form' },
  { label: '数据展示', value: 'data' },
  { label: '导航组件', value: 'navigation' },
  { label: '反馈组件', value: 'feedback' },
  { label: '其他组件', value: 'other' }
])

// 组件列表
const components = ref([
  {
    id: '1',
    name: '按钮组件',
    description: '常用的按钮组件，支持多种样式和状态',
    category: 'basic',
    version: '1.0.0',
    status: 'active',
    preview: '<button style="padding: 8px 16px; background: #409eff; color: white; border: none; border-radius: 4px;">按钮</button>',
    updateTime: '2024-01-15 14:30'
  },
  {
    id: '2',
    name: '输入框组件',
    description: '文本输入框，支持多种类型和验证',
    category: 'form',
    version: '1.2.0',
    status: 'active',
    preview: '<input style="padding: 8px 12px; border: 1px solid #dcdfe6; border-radius: 4px; width: 200px;" placeholder="请输入内容">',
    updateTime: '2024-01-14 09:15'
  },
  {
    id: '3',
    name: '表格组件',
    description: '数据表格，支持排序、筛选、分页等功能',
    category: 'data',
    version: '2.1.0',
    status: 'active',
    preview: '<table style="border-collapse: collapse; width: 100%;"><tr><th style="border: 1px solid #ddd; padding: 8px;">列1</th><th style="border: 1px solid #ddd; padding: 8px;">列2</th></tr><tr><td style="border: 1px solid #ddd; padding: 8px;">数据1</td><td style="border: 1px solid #ddd; padding: 8px;">数据2</td></tr></table>',
    updateTime: '2024-01-13 16:45'
  },
  {
    id: '4',
    name: '卡片组件',
    description: '信息卡片，用于展示结构化内容',
    category: 'data',
    version: '1.5.0',
    status: 'draft',
    preview: '<div style="border: 1px solid #e4e7ed; border-radius: 8px; padding: 16px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);"><h3 style="margin: 0 0 8px 0;">标题</h3><p style="margin: 0; color: #666;">内容描述</p></div>',
    updateTime: '2024-01-12 11:20'
  },
  {
    id: '5',
    name: '导航菜单',
    description: '侧边栏导航菜单组件',
    category: 'navigation',
    version: '1.3.0',
    status: 'active',
    preview: '<div style="background: #304156; color: white; padding: 12px; border-radius: 4px; width: 150px;"><div style="padding: 8px 0; border-bottom: 1px solid #3a4a5c;">菜单项1</div><div style="padding: 8px 0;">菜单项2</div></div>',
    updateTime: '2024-01-11 15:30'
  },
  {
    id: '6',
    name: '消息提示',
    description: '全局消息提示组件',
    category: 'feedback',
    version: '1.1.0',
    status: 'active',
    preview: '<div style="background: #f0f9ff; border: 1px solid #409eff; color: #409eff; padding: 8px 12px; border-radius: 4px; display: inline-block;">消息提示</div>',
    updateTime: '2024-01-10 10:15'
  }
])

// 过滤后的组件列表
const filteredComponents = computed(() => {
  let result = components.value
  
  // 按关键词搜索
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(component =>
      component.name.toLowerCase().includes(keyword) ||
      component.description.toLowerCase().includes(keyword)
    )
  }
  
  // 按分类筛选
  if (selectedCategory.value) {
    result = result.filter(component => component.category === selectedCategory.value)
  }
  
  return result
})

// 获取状态类型
const getStatusType = (status: string) => {
  const typeMap: Record<string, string> = {
    active: 'success',
    draft: 'warning',
    inactive: 'info'
  }
  return typeMap[status] || 'info'
}

// 获取状态文本
const getStatusText = (status: string) => {
  const textMap: Record<string, string> = {
    active: '已发布',
    draft: '草稿',
    inactive: '已停用'
  }
  return textMap[status] || '未知'
}

// 搜索处理
const handleSearch = () => {
  // 搜索逻辑已在computed中处理
}

// 筛选处理
const handleFilter = () => {
  // 筛选逻辑已在computed中处理
}

// 选择组件
const selectComponent = (component: any) => {
  console.log('选择组件:', component)
}

// 预览组件
const previewComponent = (component: any) => {
  ElMessage.info(`预览组件: ${component.name}`)
}

// 编辑组件
const editComponent = (component: any) => {
  ElMessage.info(`编辑组件: ${component.name}`)
}

// 使用组件
const useComponent = (component: any) => {
  ElMessage.success(`使用组件: ${component.name}`)
}

// 删除组件
const deleteComponent = async (component: any) => {
  try {
    await ElMessageBox.confirm(`确定要删除组件"${component.name}"吗？`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    const index = components.value.findIndex(c => c.id === component.id)
    if (index > -1) {
      components.value.splice(index, 1)
      ElMessage.success('删除成功')
    }
  } catch {
    // 用户取消
  }
}

// 重置表单
const resetForm = () => {
  componentForm.value = {
    name: '',
    description: '',
    category: '',
    preview: ''
  }
  formRef.value?.clearValidate()
}

// 添加组件
const handleAdd = async () => {
  if (!formRef.value) return
  
  try {
    await formRef.value.validate()
    
    const newComponent = {
      id: Date.now().toString(),
      ...componentForm.value,
      version: '1.0.0',
      status: 'draft',
      updateTime: new Date().toLocaleString()
    }
    
    components.value.unshift(newComponent)
    showAddDialog.value = false
    ElMessage.success('添加成功')
    resetForm()
  } catch (error) {
    console.error('表单验证失败:', error)
  }
}

onMounted(() => {
  console.log('Components page mounted')
})
</script>

<style lang="scss" scoped>
.components-page {
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 24px;
    
    .header-left {
      .page-title {
        font-size: 24px;
        font-weight: 600;
        color: #303133;
        margin-bottom: 8px;
      }
      
      .page-subtitle {
        font-size: 14px;
        color: #909399;
        margin: 0;
      }
    }
  }
  
  .filter-section {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
    padding: 20px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    
    .filter-left {
      display: flex;
      align-items: center;
    }
  }
  
  .components-content {
    .components-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
      
      .component-card {
        background: #fff;
        border-radius: 12px;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
        overflow: hidden;
        cursor: pointer;
        transition: all 0.3s;
        
        &:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }
        
        .component-preview {
          height: 120px;
          background: #f8f9fa;
          display: flex;
          align-items: center;
          justify-content: center;
          border-bottom: 1px solid #e4e7ed;
          
          .preview-content {
            max-width: 100%;
            max-height: 100%;
            overflow: hidden;
          }
        }
        
        .component-info {
          padding: 16px;
          
          .component-name {
            font-size: 16px;
            font-weight: 600;
            color: #303133;
            margin-bottom: 8px;
          }
          
          .component-desc {
            font-size: 14px;
            color: #606266;
            margin-bottom: 12px;
            line-height: 1.4;
          }
          
          .component-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
            
            .component-category {
              font-size: 12px;
              color: #909399;
              background: #f0f2f5;
              padding: 2px 8px;
              border-radius: 4px;
            }
            
            .component-version {
              font-size: 12px;
              color: #909399;
            }
          }
        }
        
        .component-actions {
          padding: 0 16px 16px;
          display: flex;
          gap: 8px;
        }
      }
    }
    
    .components-list {
      background: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      
      .component-name-cell {
        display: flex;
        align-items: center;
        gap: 12px;
        
        .preview-icon {
          width: 32px;
          height: 32px;
          background: #f8f9fa;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .components-page {
    .page-header {
      flex-direction: column;
      gap: 16px;
      align-items: stretch;
    }
    
    .filter-section {
      flex-direction: column;
      gap: 16px;
      align-items: stretch;
      
      .filter-left {
        flex-direction: column;
        gap: 12px;
        
        .el-input,
        .el-select {
          width: 100% !important;
          margin-left: 0 !important;
        }
      }
    }
    
    .components-grid {
      grid-template-columns: 1fr;
    }
  }
}
</style>
