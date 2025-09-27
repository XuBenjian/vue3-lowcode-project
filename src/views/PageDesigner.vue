<template>
  <div class="page-designer">
    <div class="designer-header">
      <div class="header-left">
        <h1 class="page-title">页面设计器</h1>
        <div class="page-info">
          <span class="page-name">{{ currentPage.name || '未命名页面' }}</span>
          <span class="page-size">{{ canvasSize.width }} × {{ canvasSize.height }}</span>
        </div>
      </div>
      <div class="header-right">
        <el-button-group>
          <el-button @click="previewPage">
            <el-icon><View /></el-icon>
            预览
          </el-button>
          <el-button @click="savePage">
            <el-icon><Document /></el-icon>
            保存
          </el-button>
          <el-button type="primary" @click="publishPage">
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
          <h3>组件库</h3>
        </div>
        <div class="components-list">
          <div
            v-for="component in componentLibrary"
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
      
      <!-- 画布区域 -->
      <div class="canvas-area">
        <div class="canvas-toolbar">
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
          <div class="toolbar-center">
            <el-select v-model="canvasSize" style="width: 120px">
              <el-option label="1920×1080" value="{ width: 1920, height: 1080 }" />
              <el-option label="1366×768" value="{ width: 1366, height: 768 }" />
              <el-option label="375×667" value="{ width: 375, height: 667 }" />
              <el-option label="414×896" value="{ width: 414, height: 896 }" />
            </el-select>
          </div>
          <div class="toolbar-right">
            <el-button-group>
              <el-button @click="zoomOut">
                <el-icon><ZoomOut /></el-icon>
              </el-button>
              <el-button>{{ Math.round(zoom * 100) }}%</el-button>
              <el-button @click="zoomIn">
                <el-icon><ZoomIn /></el-icon>
              </el-button>
            </el-button-group>
          </div>
        </div>
        
        <div class="canvas-container" @drop="handleDrop" @dragover="handleDragOver">
          <div
            class="canvas"
            :style="{
              width: canvasSize.width + 'px',
              height: canvasSize.height + 'px',
              transform: `scale(${zoom})`
            }"
          >
            <div
              v-for="(element, index) in pageElements"
              :key="element.id"
              class="canvas-element"
              :class="{ active: selectedElement?.id === element.id }"
              :style="getElementStyle(element)"
              @click="selectElement(element)"
            >
              <!-- 渲染不同类型的元素 -->
              <div v-if="element.type === 'text'" v-html="element.content" :style="element.style"></div>
              <div v-else-if="element.type === 'button'" 
                   :style="element.style"
                   @click.stop="handleElementClick(element)">
                {{ element.content }}
              </div>
              <div v-else-if="element.type === 'image'" 
                   :style="element.style"
                   :src="element.src"
                   @error="handleImageError">
                <img :src="element.src || 'https://via.placeholder.com/200x100'" 
                     :style="{ width: '100%', height: '100%', objectFit: 'cover' }" />
              </div>
              <div v-else-if="element.type === 'card'" 
                   :style="element.style">
                <h3 style="margin: 0 0 10px 0;">{{ element.title || '卡片标题' }}</h3>
                <p style="margin: 0; color: #666;">{{ element.content || '卡片内容' }}</p>
              </div>
              <div v-else :style="element.style">
                {{ element.content || '未知元素' }}
              </div>
              
              <!-- 选中状态的控制点 -->
              <div v-if="selectedElement?.id === element.id" class="element-controls">
                <div class="control-point control-point-tl" @mousedown="startResize($event, 'tl', element)"></div>
                <div class="control-point control-point-tr" @mousedown="startResize($event, 'tr', element)"></div>
                <div class="control-point control-point-bl" @mousedown="startResize($event, 'bl', element)"></div>
                <div class="control-point control-point-br" @mousedown="startResize($event, 'br', element)"></div>
              </div>
            </div>
            
            <!-- 空状态 -->
            <div v-if="pageElements.length === 0" class="empty-canvas">
              <el-icon size="48" color="#c0c4cc">
                <DocumentAdd />
              </el-icon>
              <p>拖拽组件到此处开始设计</p>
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
          <div v-if="selectedElement" class="element-properties">
            <el-form label-width="80px" size="small">
              <el-form-item label="位置">
                <div class="position-inputs">
                  <el-input-number
                    v-model="selectedElement.x"
                    :min="0"
                    :max="canvasSize.width"
                    size="small"
                    style="width: 80px"
                  />
                  <span>×</span>
                  <el-input-number
                    v-model="selectedElement.y"
                    :min="0"
                    :max="canvasSize.height"
                    size="small"
                    style="width: 80px"
                  />
                </div>
              </el-form-item>
              
              <el-form-item label="尺寸">
                <div class="size-inputs">
                  <el-input-number
                    v-model="selectedElement.width"
                    :min="1"
                    size="small"
                    style="width: 80px"
                  />
                  <span>×</span>
                  <el-input-number
                    v-model="selectedElement.height"
                    :min="1"
                    size="small"
                    style="width: 80px"
                  />
                </div>
              </el-form-item>
              
              <el-form-item label="层级">
                <el-input-number
                  v-model="selectedElement.zIndex"
                  :min="0"
                  size="small"
                  style="width: 100px"
                />
              </el-form-item>
              
              <el-form-item label="透明度">
                <el-slider
                  v-model="selectedElement.opacity"
                  :min="0"
                  :max="1"
                  :step="0.1"
                  show-input
                />
              </el-form-item>
            </el-form>
          </div>
          
          <div v-else class="no-selection">
            <el-icon size="48" color="#c0c4cc">
              <Setting />
            </el-icon>
            <p>请选择一个元素</p>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 预览对话框 -->
    <el-dialog
      v-model="showPreview"
      title="页面预览"
      width="90%"
      :before-close="closePreview"
    >
      <div class="preview-container">
        <div
          class="preview-canvas"
          :style="{
            width: canvasSize.width + 'px',
            height: canvasSize.height + 'px',
            transform: `scale(${previewZoom})`
          }"
        >
          <div
            v-for="element in pageElements"
            :key="element.id"
            class="preview-element"
            :style="getElementStyle(element)"
          >
            <component
              :is="element.component"
              v-bind="element.props"
            />
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="closePreview">关闭</el-button>
        <el-button type="primary" @click="publishPage">发布页面</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

// 响应式数据
const currentPage = ref({
  id: '',
  name: '',
  elements: []
})

const canvasSize = ref({ width: 1920, height: 1080 })
const zoom = ref(0.5)
const previewZoom = ref(0.3)
const tool = ref('select')
const selectedElement = ref(null)
const showPreview = ref(false)

// 页面元素
const pageElements = ref([])

// 组件库
const componentLibrary = ref([
  {
    type: 'button',
    name: '按钮',
    icon: 'SwitchButton',
    component: 'el-button',
    defaultProps: {
      type: 'primary',
      children: '按钮'
    }
  },
  {
    type: 'input',
    name: '输入框',
    icon: 'Edit',
    component: 'el-input',
    defaultProps: {
      placeholder: '请输入内容'
    }
  },
  {
    type: 'text',
    name: '文本',
    icon: 'Document',
    component: 'div',
    defaultProps: {
      innerHTML: '文本内容',
      style: 'font-size: 14px; color: #303133;'
    }
  },
  {
    type: 'image',
    name: '图片',
    icon: 'Picture',
    component: 'img',
    defaultProps: {
      src: 'https://via.placeholder.com/200x100',
      style: 'width: 200px; height: 100px; object-fit: cover;'
    }
  },
  {
    type: 'card',
    name: '卡片',
    icon: 'Grid',
    component: 'div',
    defaultProps: {
      innerHTML: '<div style="padding: 20px; border: 1px solid #e4e7ed; border-radius: 8px; background: #fff;"><h3 style="margin: 0 0 10px 0;">卡片标题</h3><p style="margin: 0; color: #666;">卡片内容</p></div>'
    }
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
    const canvas = document.querySelector('.canvas') as HTMLElement
    if (!canvas) return
    
    const rect = canvas.getBoundingClientRect()
    const x = (event.clientX - rect.left) / zoom.value
    const y = (event.clientY - rect.top) / zoom.value
    
    const newElement = {
      id: Date.now().toString(),
      type: componentData.type,
      component: componentData.component,
      content: componentData.defaultProps?.children || componentData.defaultProps?.innerHTML || componentData.name,
      title: componentData.name,
      src: componentData.defaultProps?.src || 'https://via.placeholder.com/200x100',
      style: {
        ...componentData.defaultProps?.style,
        position: 'absolute',
        left: Math.max(0, x - 50) + 'px',
        top: Math.max(0, y - 25) + 'px',
        width: '100px',
        height: '50px',
        zIndex: pageElements.value.length,
        opacity: 1
      },
      x: Math.max(0, x - 50),
      y: Math.max(0, y - 25),
      width: 100,
      height: 50,
      zIndex: pageElements.value.length,
      opacity: 1
    }
    
    pageElements.value.push(newElement)
    selectElement(newElement)
  } catch (error) {
    console.error('拖拽放置失败:', error)
  }
}

// 选择元素
const selectElement = (element: any) => {
  selectedElement.value = element
}

// 获取元素样式
const getElementStyle = (element: any) => {
  return {
    position: 'absolute',
    left: element.x + 'px',
    top: element.y + 'px',
    width: element.width + 'px',
    height: element.height + 'px',
    zIndex: element.zIndex,
    opacity: element.opacity,
    cursor: 'pointer'
  }
}

// 缩放控制
const zoomIn = () => {
  zoom.value = Math.min(zoom.value + 0.1, 2)
}

const zoomOut = () => {
  zoom.value = Math.max(zoom.value - 0.1, 0.1)
}

// 预览页面
const previewPage = () => {
  showPreview.value = true
}

// 关闭预览
const closePreview = () => {
  showPreview.value = false
}

// 保存页面
const savePage = () => {
  currentPage.value.elements = pageElements.value
  ElMessage.success('页面保存成功')
}

// 发布页面
const publishPage = () => {
  ElMessage.success('页面发布成功')
  showPreview.value = false
}

// 处理元素点击
const handleElementClick = (element: any) => {
  console.log('元素被点击:', element)
  ElMessage.info(`点击了${element.type}元素`)
}

// 处理图片加载错误
const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = 'https://via.placeholder.com/200x100?text=图片加载失败'
}

// 开始调整大小
const startResize = (event: MouseEvent, direction: string, element: any) => {
  event.stopPropagation()
  const startX = event.clientX
  const startY = event.clientY
  const startWidth = element.width
  const startHeight = element.height
  const startX_pos = element.x
  const startY_pos = element.y

  const handleMouseMove = (e: MouseEvent) => {
    const deltaX = (e.clientX - startX) / zoom.value
    const deltaY = (e.clientY - startY) / zoom.value

    switch (direction) {
      case 'br':
        element.width = Math.max(20, startWidth + deltaX)
        element.height = Math.max(20, startHeight + deltaY)
        break
      case 'tr':
        element.width = Math.max(20, startWidth + deltaX)
        element.height = Math.max(20, startHeight - deltaY)
        element.y = startY_pos + (startHeight - element.height)
        break
      case 'bl':
        element.width = Math.max(20, startWidth - deltaX)
        element.height = Math.max(20, startHeight + deltaY)
        element.x = startX_pos + (startWidth - element.width)
        break
      case 'tl':
        element.width = Math.max(20, startWidth - deltaX)
        element.height = Math.max(20, startHeight - deltaY)
        element.x = startX_pos + (startWidth - element.width)
        element.y = startY_pos + (startHeight - element.height)
        break
    }

    // 更新样式
    element.style.left = element.x + 'px'
    element.style.top = element.y + 'px'
    element.style.width = element.width + 'px'
    element.style.height = element.height + 'px'
  }

  const handleMouseUp = () => {
    document.removeEventListener('mousemove', handleMouseMove)
    document.removeEventListener('mouseup', handleMouseUp)
  }

  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('mouseup', handleMouseUp)
}

onMounted(() => {
  console.log('PageDesigner mounted')
})
</script>

<style lang="scss" scoped>
.page-designer {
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
    
    .page-info {
      display: flex;
      align-items: center;
      gap: 16px;
      font-size: 12px;
      color: #909399;
      
      .page-name {
        font-weight: 500;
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

.canvas-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #f8f9fa;
  
  .canvas-toolbar {
    height: 50px;
    background: #fff;
    border-bottom: 1px solid #e4e7ed;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;
  }
  
  .canvas-container {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: auto;
    padding: 20px;
    
    .canvas {
      position: relative;
      background: #fff;
      border: 1px solid #e4e7ed;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      transform-origin: center center;
      
      .canvas-element {
        border: 2px solid transparent;
        
        &.active {
          border-color: #409eff;
        }
        
        .element-controls {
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
        }
      }
      
      .empty-canvas {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        text-align: center;
        color: #c0c4cc;
        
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
    
    .element-properties {
      .position-inputs,
      .size-inputs {
        display: flex;
        align-items: center;
        gap: 8px;
        
        span {
          color: #909399;
        }
      }
    }
    
    .no-selection {
      text-align: center;
      color: #c0c4cc;
      padding: 40px 0;
      
      p {
        margin-top: 16px;
        font-size: 14px;
      }
    }
  }
}

.preview-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  background: #f8f9fa;
  
  .preview-canvas {
    background: #fff;
    border: 1px solid #e4e7ed;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transform-origin: center center;
    
    .preview-element {
      position: absolute;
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
  
  .canvas-area {
    flex: 1;
  }
}
</style>
