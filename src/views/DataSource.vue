<template>
  <div class="data-source-page">
    <div class="page-header">
      <div class="header-left">
        <h1 class="page-title">数据源管理</h1>
        <p class="page-subtitle">配置和管理数据连接</p>
      </div>
      <div class="header-right">
        <el-button type="primary" @click="showAddDialog = true">
          <el-icon><Plus /></el-icon>
          添加数据源
        </el-button>
      </div>
    </div>
    
    <!-- 数据源列表 -->
    <div class="data-sources-content">
      <div class="sources-grid">
        <div
          v-for="source in dataSources"
          :key="source.id"
          class="source-card"
          :class="{ active: source.status === 'connected' }"
        >
          <div class="source-header">
            <div class="source-icon">
              <el-icon size="24" :color="getSourceColor(source.type)">
                <component :is="getSourceIcon(source.type)" />
              </el-icon>
            </div>
            <div class="source-info">
              <div class="source-name">{{ source.name }}</div>
              <div class="source-type">{{ getSourceTypeText(source.type) }}</div>
            </div>
            <div class="source-status">
              <el-tag :type="getStatusType(source.status)">
                {{ getStatusText(source.status) }}
              </el-tag>
            </div>
          </div>
          
          <div class="source-details">
            <div class="detail-item">
              <span class="label">连接地址:</span>
              <span class="value">{{ source.host }}:{{ source.port }}</span>
            </div>
            <div class="detail-item">
              <span class="label">数据库:</span>
              <span class="value">{{ source.database }}</span>
            </div>
            <div class="detail-item">
              <span class="label">更新时间:</span>
              <span class="value">{{ source.updateTime }}</span>
            </div>
          </div>
          
          <div class="source-actions">
            <el-button size="small" @click="testConnection(source)">
              <el-icon><Connection /></el-icon>
              测试连接
            </el-button>
            <el-button size="small" @click="editSource(source)">
              <el-icon><Edit /></el-icon>
              编辑
            </el-button>
            <el-button size="small" type="danger" @click="deleteSource(source)">
              <el-icon><Delete /></el-icon>
              删除
            </el-button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 添加数据源对话框 -->
    <el-dialog
      v-model="showAddDialog"
      :title="editingSource ? '编辑数据源' : '添加数据源'"
      width="600px"
      @close="resetForm"
    >
      <el-form
        ref="formRef"
        :model="sourceForm"
        :rules="formRules"
        label-width="100px"
      >
        <el-form-item label="数据源名称" prop="name">
          <el-input v-model="sourceForm.name" placeholder="请输入数据源名称" />
        </el-form-item>
        
        <el-form-item label="数据源类型" prop="type">
          <el-select v-model="sourceForm.type" placeholder="请选择数据源类型" @change="handleTypeChange">
            <el-option
              v-for="type in sourceTypes"
              :key="type.value"
              :label="type.label"
              :value="type.value"
            />
          </el-select>
        </el-form-item>
        
        <el-form-item label="主机地址" prop="host">
          <el-input v-model="sourceForm.host" placeholder="请输入主机地址" />
        </el-form-item>
        
        <el-form-item label="端口" prop="port">
          <el-input-number
            v-model="sourceForm.port"
            :min="1"
            :max="65535"
            placeholder="请输入端口"
            style="width: 100%"
          />
        </el-form-item>
        
        <el-form-item label="数据库名" prop="database">
          <el-input v-model="sourceForm.database" placeholder="请输入数据库名" />
        </el-form-item>
        
        <el-form-item label="用户名" prop="username">
          <el-input v-model="sourceForm.username" placeholder="请输入用户名" />
        </el-form-item>
        
        <el-form-item label="密码" prop="password">
          <el-input
            v-model="sourceForm.password"
            type="password"
            placeholder="请输入密码"
            show-password
          />
        </el-form-item>
        
        <el-form-item label="连接池配置">
          <div class="pool-config">
            <el-form-item label="最大连接数" style="margin-bottom: 16px;">
              <el-input-number
                v-model="sourceForm.maxConnections"
                :min="1"
                :max="100"
                style="width: 100%"
              />
            </el-form-item>
            <el-form-item label="连接超时(秒)" style="margin-bottom: 16px;">
              <el-input-number
                v-model="sourceForm.timeout"
                :min="1"
                :max="300"
                style="width: 100%"
              />
            </el-form-item>
          </div>
        </el-form-item>
        
        <el-form-item label="描述">
          <el-input
            v-model="sourceForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入数据源描述"
          />
        </el-form-item>
      </el-form>
      
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button @click="testConnectionForm">测试连接</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
    
    <!-- 数据表管理对话框 -->
    <el-dialog
      v-model="showTablesDialog"
      title="数据表管理"
      width="800px"
    >
      <div class="tables-content">
        <div class="tables-header">
          <h3>{{ selectedSource?.name }} - 数据表</h3>
          <el-button size="small" @click="refreshTables">
            <el-icon><Refresh /></el-icon>
            刷新
          </el-button>
        </div>
        
        <el-table :data="tables" style="width: 100%">
          <el-table-column prop="name" label="表名" />
          <el-table-column prop="comment" label="注释" />
          <el-table-column prop="rows" label="行数" width="100" />
          <el-table-column prop="size" label="大小" width="100" />
          <el-table-column prop="createTime" label="创建时间" width="160" />
          <el-table-column label="操作" width="180">
            <template #default="{ row }">
              <el-button size="small" @click="viewTableStructure(row)">结构</el-button>
              <el-button size="small" @click="viewTableData(row)">数据</el-button>
              <el-button size="small" type="primary" @click="executeSQL(row)">SQL</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'

// 响应式数据
const showAddDialog = ref(false)
const showTablesDialog = ref(false)
const editingSource = ref(null)
const selectedSource = ref(null)
const formRef = ref<FormInstance>()

// 数据源表单
const sourceForm = ref({
  name: '',
  type: '',
  host: '',
  port: 3306,
  database: '',
  username: '',
  password: '',
  maxConnections: 10,
  timeout: 30,
  description: ''
})

// 表单验证规则
const formRules: FormRules = {
  name: [
    { required: true, message: '请输入数据源名称', trigger: 'blur' }
  ],
  type: [
    { required: true, message: '请选择数据源类型', trigger: 'change' }
  ],
  host: [
    { required: true, message: '请输入主机地址', trigger: 'blur' }
  ],
  port: [
    { required: true, message: '请输入端口', trigger: 'blur' }
  ],
  database: [
    { required: true, message: '请输入数据库名', trigger: 'blur' }
  ],
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ]
}

// 数据源类型
const sourceTypes = ref([
  { label: 'MySQL', value: 'mysql' },
  { label: 'PostgreSQL', value: 'postgresql' },
  { label: 'SQL Server', value: 'sqlserver' },
  { label: 'Oracle', value: 'oracle' },
  { label: 'MongoDB', value: 'mongodb' },
  { label: 'Redis', value: 'redis' }
])

// 数据源列表
const dataSources = ref([
  {
    id: '1',
    name: '主数据库',
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    database: 'main_db',
    username: 'root',
    status: 'connected',
    updateTime: '2024-01-15 14:30'
  },
  {
    id: '2',
    name: '用户数据库',
    type: 'postgresql',
    host: '192.168.1.100',
    port: 5432,
    database: 'user_db',
    username: 'postgres',
    status: 'disconnected',
    updateTime: '2024-01-14 09:15'
  },
  {
    id: '3',
    name: '缓存数据库',
    type: 'redis',
    host: 'localhost',
    port: 6379,
    database: '0',
    username: '',
    status: 'connected',
    updateTime: '2024-01-13 16:45'
  }
])

// 数据表列表
const tables = ref([
  {
    name: 'users',
    comment: '用户表',
    rows: 1250,
    size: '2.5MB',
    createTime: '2024-01-01 10:00:00'
  },
  {
    name: 'orders',
    comment: '订单表',
    rows: 5600,
    size: '8.2MB',
    createTime: '2024-01-02 14:30:00'
  },
  {
    name: 'products',
    comment: '商品表',
    rows: 890,
    size: '1.8MB',
    createTime: '2024-01-03 09:15:00'
  }
])

// 获取数据源图标
const getSourceIcon = (type: string) => {
  const iconMap: Record<string, string> = {
    mysql: 'Database',
    postgresql: 'Database',
    sqlserver: 'Database',
    oracle: 'Database',
    mongodb: 'Database',
    redis: 'Connection'
  }
  return iconMap[type] || 'Database'
}

// 获取数据源颜色
const getSourceColor = (type: string) => {
  const colorMap: Record<string, string> = {
    mysql: '#00758f',
    postgresql: '#336791',
    sqlserver: '#cc2927',
    oracle: '#f80000',
    mongodb: '#47a248',
    redis: '#dc382d'
  }
  return colorMap[type] || '#409eff'
}

// 获取数据源类型文本
const getSourceTypeText = (type: string) => {
  const typeMap: Record<string, string> = {
    mysql: 'MySQL',
    postgresql: 'PostgreSQL',
    sqlserver: 'SQL Server',
    oracle: 'Oracle',
    mongodb: 'MongoDB',
    redis: 'Redis'
  }
  return typeMap[type] || type
}

// 获取状态类型
const getStatusType = (status: string) => {
  const typeMap: Record<string, string> = {
    connected: 'success',
    disconnected: 'danger',
    connecting: 'warning'
  }
  return typeMap[status] || 'info'
}

// 获取状态文本
const getStatusText = (status: string) => {
  const textMap: Record<string, string> = {
    connected: '已连接',
    disconnected: '未连接',
    connecting: '连接中'
  }
  return textMap[status] || '未知'
}

// 处理类型变化
const handleTypeChange = (type: string) => {
  // 根据类型设置默认端口
  const defaultPorts: Record<string, number> = {
    mysql: 3306,
    postgresql: 5432,
    sqlserver: 1433,
    oracle: 1521,
    mongodb: 27017,
    redis: 6379
  }
  sourceForm.value.port = defaultPorts[type] || 3306
}

// 测试连接
const testConnection = async (source: any) => {
  try {
    ElMessage.info('正在测试连接...')
    // 模拟测试连接
    await new Promise(resolve => setTimeout(resolve, 2000))
    ElMessage.success('连接测试成功')
  } catch (error) {
    ElMessage.error('连接测试失败')
  }
}

// 测试表单连接
const testConnectionForm = async () => {
  try {
    await formRef.value?.validate()
    ElMessage.info('正在测试连接...')
    // 模拟测试连接
    await new Promise(resolve => setTimeout(resolve, 2000))
    ElMessage.success('连接测试成功')
  } catch (error) {
    ElMessage.error('请先填写完整信息')
  }
}

// 编辑数据源
const editSource = (source: any) => {
  editingSource.value = source
  sourceForm.value = { ...source }
  showAddDialog.value = true
}

// 删除数据源
const deleteSource = async (source: any) => {
  try {
    await ElMessageBox.confirm(`确定要删除数据源"${source.name}"吗？`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    const index = dataSources.value.findIndex(s => s.id === source.id)
    if (index > -1) {
      dataSources.value.splice(index, 1)
      ElMessage.success('删除成功')
    }
  } catch {
    // 用户取消
  }
}

// 重置表单
const resetForm = () => {
  sourceForm.value = {
    name: '',
    type: '',
    host: '',
    port: 3306,
    database: '',
    username: '',
    password: '',
    maxConnections: 10,
    timeout: 30,
    description: ''
  }
  editingSource.value = null
  formRef.value?.clearValidate()
}

// 提交表单
const handleSubmit = async () => {
  if (!formRef.value) return
  
  try {
    await formRef.value.validate()
    
    if (editingSource.value) {
      // 编辑模式
      const index = dataSources.value.findIndex(s => s.id === editingSource.value.id)
      if (index > -1) {
        dataSources.value[index] = {
          ...dataSources.value[index],
          ...sourceForm.value,
          updateTime: new Date().toLocaleString()
        }
      }
      ElMessage.success('更新成功')
    } else {
      // 添加模式
      const newSource = {
        id: Date.now().toString(),
        ...sourceForm.value,
        status: 'disconnected',
        updateTime: new Date().toLocaleString()
      }
      dataSources.value.unshift(newSource)
      ElMessage.success('添加成功')
    }
    
    showAddDialog.value = false
    resetForm()
  } catch (error) {
    console.error('表单验证失败:', error)
  }
}

// 刷新数据表
const refreshTables = () => {
  ElMessage.success('数据表已刷新')
}

// 查看表结构
const viewTableStructure = (table: any) => {
  ElMessage.info(`查看表结构: ${table.name}`)
}

// 查看表数据
const viewTableData = (table: any) => {
  ElMessage.info(`查看表数据: ${table.name}`)
}

// 执行SQL
const executeSQL = (table: any) => {
  ElMessage.info(`执行SQL: ${table.name}`)
}

onMounted(() => {
  console.log('DataSource page mounted')
})
</script>

<style lang="scss" scoped>
.data-source-page {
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
  
  .data-sources-content {
    .sources-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 20px;
      
      .source-card {
        background: #fff;
        border-radius: 12px;
        padding: 20px;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
        border: 2px solid transparent;
        transition: all 0.3s;
        
        &:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        }
        
        &.active {
          border-color: #67c23a;
        }
        
        .source-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
          
          .source-icon {
            width: 48px;
            height: 48px;
            border-radius: 8px;
            background: #f5f7fa;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          
          .source-info {
            flex: 1;
            
            .source-name {
              font-size: 16px;
              font-weight: 600;
              color: #303133;
              margin-bottom: 4px;
            }
            
            .source-type {
              font-size: 12px;
              color: #909399;
            }
          }
        }
        
        .source-details {
          margin-bottom: 16px;
          
          .detail-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 8px;
            
            .label {
              font-size: 12px;
              color: #909399;
            }
            
            .value {
              font-size: 12px;
              color: #606266;
              font-weight: 500;
            }
          }
        }
        
        .source-actions {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
      }
    }
  }
  
  .pool-config {
    background: #f8f9fa;
    padding: 16px;
    border-radius: 6px;
    border: 1px solid #e4e7ed;
  }
  
  .tables-content {
    .tables-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      
      h3 {
        font-size: 16px;
        font-weight: 600;
        color: #303133;
        margin: 0;
      }
    }
  }
}

@media (max-width: 768px) {
  .data-source-page {
    .page-header {
      flex-direction: column;
      gap: 16px;
      align-items: stretch;
    }
    
    .sources-grid {
      grid-template-columns: 1fr;
    }
    
    .source-actions {
      justify-content: center;
    }
  }
}
</style>
