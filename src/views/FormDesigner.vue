<template>
  <div class="form-designer">
    <div class="designer-header">
      <div class="header-left">
        <h1 class="page-title">表单设计器</h1>
        <div class="form-info">
          <span class="form-name">{{ currentForm.name || '未命名表单' }}</span>
          <span class="form-status" :class="currentForm.status">
            {{ getStatusText(currentForm.status) }}
          </span>
        </div>
      </div>
      <div class="header-right">
        <el-button-group>
          <el-button @click="previewForm">
            <el-icon><View /></el-icon>
            预览
          </el-button>
          <el-button @click="saveForm">
            <el-icon><Document /></el-icon>
            保存
          </el-button>
          <el-button type="primary" @click="publishForm">
            <el-icon><Upload /></el-icon>
            发布
          </el-button>
        </el-button-group>
      </div>
    </div>
    
    <div class="designer-content">
      <!-- 组件面板 -->
      <div class="components-panel">
        <div class="panel-header">
          <h3>表单组件</h3>
        </div>
        <div class="components-list">
          <div
            v-for="component in formComponents"
            :key="component.type"
            class="component-item"
            draggable="true"
            @dragstart="handleDragStart($event, component)"
          >
            <div class="component-icon">
              <el-icon>
                <component :is="component.icon" />
              </el-icon>
            </div>
            <div class="component-name">{{ component.name }}</div>
          </div>
        </div>
      </div>
      
      <!-- 表单设计区域 -->
      <div class="form-area">
        <div class="form-toolbar">
          <div class="toolbar-left">
            <el-button-group>
              <el-button
                :type="tool === 'select' ? 'primary' : ''"
                @click="tool = 'select'"
              >
                <el-icon><Pointer /></el-icon>
                选择
              </el-button>
              <el-button
                :type="tool === 'hand' ? 'primary' : ''"
                @click="tool = 'hand'"
              >
                <el-icon><Hand /></el-icon>
                拖拽
              </el-button>
            </el-button-group>
          </div>
          <div class="toolbar-right">
            <el-button @click="clearForm">
              <el-icon><Delete /></el-icon>
              清空
            </el-button>
          </div>
        </div>
        
        <div class="form-container" @drop="handleDrop" @dragover="handleDragOver">
          <div class="form-preview">
            <div
              v-for="(field, index) in formFields"
              :key="field.id"
              class="form-field"
              :class="{ active: selectedField?.id === field.id }"
              @click="selectField(field)"
            >
              <div class="field-label">
                <span v-if="field.required" class="required">*</span>
                {{ field.label }}
              </div>
              <div class="field-component">
                <!-- 根据字段类型渲染不同的组件 -->
                <el-input
                  v-if="field.type === 'input'"
                  :placeholder="field.placeholder"
                  :disabled="true"
                  @click.stop
                />
                <el-input
                  v-else-if="field.type === 'textarea'"
                  type="textarea"
                  :rows="3"
                  :placeholder="field.placeholder"
                  :disabled="true"
                  @click.stop
                />
                <el-select
                  v-else-if="field.type === 'select'"
                  :placeholder="field.placeholder"
                  :disabled="true"
                  @click.stop
                >
                  <el-option label="选项1" value="1" />
                  <el-option label="选项2" value="2" />
                </el-select>
                <el-radio-group
                  v-else-if="field.type === 'radio'"
                  :disabled="true"
                  @click.stop
                >
                  <el-radio label="选项1" />
                  <el-radio label="选项2" />
                </el-radio-group>
                <el-checkbox-group
                  v-else-if="field.type === 'checkbox'"
                  :disabled="true"
                  @click.stop
                >
                  <el-checkbox label="选项1" />
                  <el-checkbox label="选项2" />
                </el-checkbox-group>
                <el-date-picker
                  v-else-if="field.type === 'date'"
                  type="date"
                  :placeholder="field.placeholder"
                  :disabled="true"
                  @click.stop
                />
                <el-input-number
                  v-else-if="field.type === 'number'"
                  :min="0"
                  :max="999999"
                  :disabled="true"
                  @click.stop
                />
                <el-switch
                  v-else-if="field.type === 'switch'"
                  :disabled="true"
                  @click.stop
                />
                <div v-else class="unknown-field">
                  未知字段类型: {{ field.type }}
                </div>
              </div>
              
              <!-- 选中状态的控制点 -->
              <div v-if="selectedField?.id === field.id" class="field-controls">
                <div class="control-point control-point-tl"></div>
                <div class="control-point control-point-tr"></div>
                <div class="control-point control-point-bl"></div>
                <div class="control-point control-point-br"></div>
                <div class="field-actions">
                  <el-button size="small" @click="moveFieldUp(index)">
                    <el-icon><ArrowUp /></el-icon>
                  </el-button>
                  <el-button size="small" @click="moveFieldDown(index)">
                    <el-icon><ArrowDown /></el-icon>
                  </el-button>
                  <el-button size="small" type="danger" @click="removeField(index)">
                    <el-icon><Delete /></el-icon>
                  </el-button>
                </div>
              </div>
            </div>
            
            <!-- 空状态 -->
            <div v-if="formFields.length === 0" class="empty-form">
              <el-icon size="48" color="#c0c4cc">
                <DocumentAdd />
              </el-icon>
              <p>拖拽组件到此处开始设计表单</p>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 属性面板 -->
      <div class="properties-panel">
        <div class="panel-header">
          <h3>属性设置</h3>
        </div>
        <div class="properties-content">
          <div v-if="selectedField" class="field-properties">
            <el-form label-width="80px" size="small">
              <el-form-item label="字段标签">
                <el-input v-model="selectedField.label" placeholder="请输入字段标签" />
              </el-form-item>
              
              <el-form-item label="占位符">
                <el-input v-model="selectedField.placeholder" placeholder="请输入占位符" />
              </el-form-item>
              
              <el-form-item label="是否必填">
                <el-switch v-model="selectedField.required" />
              </el-form-item>
              
              <el-form-item label="字段宽度">
                <el-select v-model="selectedField.width" style="width: 100%">
                  <el-option label="25%" value="25%" />
                  <el-option label="50%" value="50%" />
                  <el-option label="75%" value="75%" />
                  <el-option label="100%" value="100%" />
                </el-select>
              </el-form-item>
              
              <el-form-item label="验证规则">
                <el-input
                  v-model="selectedField.validation"
                  type="textarea"
                  :rows="3"
                  placeholder="请输入验证规则"
                />
              </el-form-item>
              
              <el-form-item label="默认值">
                <el-input v-model="selectedField.defaultValue" placeholder="请输入默认值" />
              </el-form-item>
              
              <!-- 选项配置（仅对选择类组件显示） -->
              <el-form-item v-if="['select', 'radio', 'checkbox'].includes(selectedField.type)" label="选项配置">
                <div class="options-config">
                  <div
                    v-for="(option, index) in selectedField.options"
                    :key="index"
                    class="option-item"
                  >
                    <el-input
                      v-model="option.label"
                      placeholder="选项标签"
                      style="width: 120px; margin-right: 8px"
                    />
                    <el-input
                      v-model="option.value"
                      placeholder="选项值"
                      style="width: 120px; margin-right: 8px"
                    />
                    <el-button
                      type="danger"
                      size="small"
                      @click="removeOption(index)"
                    >
                      删除
                    </el-button>
                  </div>
                  <el-button
                    type="primary"
                    size="small"
                    @click="addOption"
                  >
                    添加选项
                  </el-button>
                </div>
              </el-form-item>
            </el-form>
          </div>
          
          <div v-else class="no-selection">
            <el-icon size="48" color="#c0c4cc">
              <Setting />
            </el-icon>
            <p>请选择一个字段</p>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 预览对话框 -->
    <el-dialog
      v-model="showPreview"
      title="表单预览"
      width="600px"
      @close="closePreview"
    >
      <div class="preview-container">
        <el-form :model="previewData" label-width="100px">
          <el-form-item
            v-for="field in formFields"
            :key="field.id"
            :label="field.label"
            :required="field.required"
          >
            <component
              :is="field.component"
              v-model="previewData[field.name]"
              v-bind="field.props"
              :placeholder="field.placeholder"
            />
          </el-form-item>
        </el-form>
      </div>
      <template #footer>
        <el-button @click="closePreview">关闭</el-button>
        <el-button type="primary" @click="submitPreview">提交</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

// 响应式数据
const currentForm = ref({
  id: '',
  name: '',
  status: 'draft'
})

const tool = ref('select')
const selectedField = ref(null)
const showPreview = ref(false)
const previewData = ref({})

// 表单字段
const formFields = ref([])

// 表单组件库
const formComponents = ref([
  {
    type: 'input',
    name: '输入框',
    icon: 'Edit',
    component: 'el-input',
    defaultProps: {
      type: 'text'
    }
  },
  {
    type: 'textarea',
    name: '文本域',
    icon: 'Document',
    component: 'el-input',
    defaultProps: {
      type: 'textarea',
      rows: 3
    }
  },
  {
    type: 'select',
    name: '下拉选择',
    icon: 'ArrowDown',
    component: 'el-select',
    defaultProps: {
      placeholder: '请选择'
    }
  },
  {
    type: 'radio',
    name: '单选框',
    icon: 'CircleCheck',
    component: 'el-radio-group',
    defaultProps: {}
  },
  {
    type: 'checkbox',
    name: '复选框',
    icon: 'Select',
    component: 'el-checkbox-group',
    defaultProps: {}
  },
  {
    type: 'date',
    name: '日期选择',
    icon: 'Calendar',
    component: 'el-date-picker',
    defaultProps: {
      type: 'date',
      placeholder: '请选择日期'
    }
  },
  {
    type: 'number',
    name: '数字输入',
    icon: 'Calculator',
    component: 'el-input-number',
    defaultProps: {
      min: 0,
      max: 999999
    }
  },
  {
    type: 'switch',
    name: '开关',
    icon: 'Switch',
    component: 'el-switch',
    defaultProps: {}
  }
])

// 拖拽开始
const handleDragStart = (event: DragEvent, component: any) => {
  event.dataTransfer?.setData('application/json', JSON.stringify(component))
}

// 拖拽悬停
const handleDragOver = (event: DragEvent) => {
  event.preventDefault()
}

// 拖拽放置
const handleDrop = (event: DragEvent) => {
  event.preventDefault()
  
  try {
    const componentData = JSON.parse(event.dataTransfer?.getData('application/json') || '{}')
    
    const newField = {
      id: Date.now().toString(),
      name: `field_${Date.now()}`,
      label: componentData.name,
      type: componentData.type,
      component: componentData.component,
      props: { ...componentData.defaultProps },
      placeholder: `请输入${componentData.name}`,
      required: false,
      width: '100%',
      validation: '',
      defaultValue: '',
      options: componentData.type === 'select' || componentData.type === 'radio' || componentData.type === 'checkbox' 
        ? [
            { label: '选项1', value: '1' },
            { label: '选项2', value: '2' }
          ] 
        : []
    }
    
    formFields.value.push(newField)
    selectField(newField)
  } catch (error) {
    console.error('拖拽放置失败:', error)
  }
}

// 选择字段
const selectField = (field: any) => {
  selectedField.value = field
}

// 上移字段
const moveFieldUp = (index: number) => {
  if (index > 0) {
    const field = formFields.value.splice(index, 1)[0]
    formFields.value.splice(index - 1, 0, field)
  }
}

// 下移字段
const moveFieldDown = (index: number) => {
  if (index < formFields.value.length - 1) {
    const field = formFields.value.splice(index, 1)[0]
    formFields.value.splice(index + 1, 0, field)
  }
}

// 删除字段
const removeField = (index: number) => {
  formFields.value.splice(index, 1)
  selectedField.value = null
}

// 清空表单
const clearForm = () => {
  formFields.value = []
  selectedField.value = null
}

// 获取状态文本
const getStatusText = (status: string) => {
  const textMap: Record<string, string> = {
    draft: '草稿',
    published: '已发布',
    archived: '已归档'
  }
  return textMap[status] || '未知'
}

// 预览表单
const previewForm = () => {
  showPreview.value = true
  // 初始化预览数据
  previewData.value = {}
  formFields.value.forEach(field => {
    previewData.value[field.name] = field.defaultValue || ''
  })
}

// 关闭预览
const closePreview = () => {
  showPreview.value = false
}

// 提交预览
const submitPreview = () => {
  ElMessage.success('表单提交成功')
  console.log('表单数据:', previewData.value)
}

// 保存表单
const saveForm = () => {
  currentForm.value.elements = formFields.value
  ElMessage.success('表单保存成功')
}

// 发布表单
const publishForm = () => {
  currentForm.value.status = 'published'
  ElMessage.success('表单发布成功')
}

// 添加选项
const addOption = () => {
  if (selectedField.value) {
    if (!selectedField.value.options) {
      selectedField.value.options = []
    }
    selectedField.value.options.push({
      label: `选项${selectedField.value.options.length + 1}`,
      value: `${selectedField.value.options.length + 1}`
    })
  }
}

// 删除选项
const removeOption = (index: number) => {
  if (selectedField.value && selectedField.value.options) {
    selectedField.value.options.splice(index, 1)
  }
}

onMounted(() => {
  console.log('FormDesigner mounted')
})
</script>

<style lang="scss" scoped>
.form-designer {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f5f5;
}

.designer-header {
  height: 60px;
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  
  .header-left {
    .page-title {
      font-size: 18px;
      font-weight: 600;
      color: #303133;
      margin: 0 0 4px 0;
    }
    
    .form-info {
      display: flex;
      align-items: center;
      gap: 16px;
      font-size: 12px;
      
      .form-name {
        font-weight: 500;
        color: #303133;
      }
      
      .form-status {
        padding: 2px 8px;
        border-radius: 4px;
        font-size: 11px;
        
        &.draft {
          background: #fdf6ec;
          color: #e6a23c;
        }
        
        &.published {
          background: #e1f3d8;
          color: #67c23a;
        }
        
        &.archived {
          background: #f4f4f5;
          color: #909399;
        }
      }
    }
  }
}

.designer-content {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.components-panel {
  width: 240px;
  background: #fff;
  border-right: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
  
  .panel-header {
    height: 50px;
    display: flex;
    align-items: center;
    padding: 0 16px;
    border-bottom: 1px solid #e4e7ed;
    
    h3 {
      font-size: 14px;
      font-weight: 600;
      color: #303133;
      margin: 0;
    }
  }
  
  .components-list {
    flex: 1;
    padding: 16px;
    overflow-y: auto;
    
    .component-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      border: 1px solid #e4e7ed;
      border-radius: 6px;
      margin-bottom: 8px;
      cursor: grab;
      transition: all 0.3s;
      
      &:hover {
        border-color: #409eff;
        background: #f0f9ff;
      }
      
      &:active {
        cursor: grabbing;
      }
      
      .component-icon {
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f5f7fa;
        border-radius: 4px;
        color: #606266;
      }
      
      .component-name {
        font-size: 14px;
        color: #303133;
      }
    }
  }
}

.form-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #f8f9fa;
  
  .form-toolbar {
    height: 50px;
    background: #fff;
    border-bottom: 1px solid #e4e7ed;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;
  }
  
  .form-container {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: auto;
    padding: 20px;
    
    .form-preview {
      width: 100%;
      max-width: 600px;
      background: #fff;
      border-radius: 8px;
      padding: 24px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
      
      .form-field {
        position: relative;
        margin-bottom: 20px;
        padding: 12px;
        border: 2px solid transparent;
        border-radius: 6px;
        transition: all 0.3s;
        
        &:hover {
          border-color: #e4e7ed;
        }
        
        &.active {
          border-color: #409eff;
          background: #f0f9ff;
        }
        
        .field-label {
          margin-bottom: 8px;
          font-size: 14px;
          color: #606266;
          
          .required {
            color: #f56c6c;
            margin-right: 4px;
          }
        }
        
        .field-component {
          width: 100%;
        }
        
        .field-controls {
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          pointer-events: none;
          
          .control-point {
            position: absolute;
            width: 8px;
            height: 8px;
            background: #409eff;
            border: 1px solid #fff;
            border-radius: 50%;
            pointer-events: all;
            cursor: nw-resize;
            
            &.control-point-tl {
              top: -4px;
              left: -4px;
            }
            
            &.control-point-tr {
              top: -4px;
              right: -4px;
              cursor: ne-resize;
            }
            
            &.control-point-bl {
              bottom: -4px;
              left: -4px;
              cursor: sw-resize;
            }
            
            &.control-point-br {
              bottom: -4px;
              right: -4px;
              cursor: se-resize;
            }
          }
          
          .field-actions {
            position: absolute;
            top: -30px;
            right: 0;
            display: flex;
            gap: 4px;
            pointer-events: all;
          }
        }
      }
      
      .empty-form {
        text-align: center;
        color: #c0c4cc;
        padding: 60px 0;
        
        p {
          margin-top: 16px;
          font-size: 14px;
        }
      }
    }
  }
}

.properties-panel {
  width: 280px;
  background: #fff;
  border-left: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
  
  .panel-header {
    height: 50px;
    display: flex;
    align-items: center;
    padding: 0 16px;
    border-bottom: 1px solid #e4e7ed;
    
    h3 {
      font-size: 14px;
      font-weight: 600;
      color: #303133;
      margin: 0;
    }
  }
  
  .properties-content {
    flex: 1;
    padding: 16px;
    overflow-y: auto;
    
    .no-selection {
      text-align: center;
      color: #c0c4cc;
      padding: 40px 0;
      
      p {
        margin-top: 16px;
        font-size: 14px;
      }
    }
    
    .options-config {
      .option-item {
        display: flex;
        align-items: center;
        margin-bottom: 8px;
      }
    }
    
    .unknown-field {
      padding: 8px 12px;
      background: #f5f7fa;
      border: 1px solid #e4e7ed;
      border-radius: 4px;
      color: #909399;
      font-size: 12px;
    }
  }
}

.preview-container {
  .el-form {
    .el-form-item {
      margin-bottom: 20px;
    }
  }
}

@media (max-width: 1200px) {
  .components-panel {
    width: 200px;
  }
  
  .properties-panel {
    width: 240px;
  }
}

@media (max-width: 768px) {
  .designer-content {
    flex-direction: column;
  }
  
  .components-panel,
  .properties-panel {
    width: 100%;
    height: 200px;
  }
  
  .form-area {
    flex: 1;
  }
}
</style>
