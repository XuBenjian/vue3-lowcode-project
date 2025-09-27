<template>
  <div class="settings-page">
    <div class="page-header">
      <h1 class="page-title">系统设置</h1>
      <p class="page-subtitle">配置系统参数和个性化设置</p>
    </div>
    
    <div class="settings-content">
      <div class="settings-sidebar">
        <el-menu
          :default-active="activeTab"
          class="settings-menu"
          @select="handleTabSelect"
        >
          <el-menu-item index="general">
            <el-icon><Setting /></el-icon>
            <span>基本设置</span>
          </el-menu-item>
          <el-menu-item index="appearance">
            <el-icon><Brush /></el-icon>
            <span>外观设置</span>
          </el-menu-item>
          <el-menu-item index="security">
            <el-icon><Lock /></el-icon>
            <span>安全设置</span>
          </el-menu-item>
          <el-menu-item index="notification">
            <el-icon><Bell /></el-icon>
            <span>通知设置</span>
          </el-menu-item>
          <el-menu-item index="backup">
            <el-icon><Download /></el-icon>
            <span>备份设置</span>
          </el-menu-item>
          <el-menu-item index="about">
            <el-icon><InfoFilled /></el-icon>
            <span>关于系统</span>
          </el-menu-item>
        </el-menu>
      </div>
      
      <div class="settings-main">
        <!-- 基本设置 -->
        <div v-if="activeTab === 'general'" class="settings-panel">
          <h2 class="panel-title">基本设置</h2>
          <el-form :model="generalSettings" label-width="120px">
            <el-form-item label="系统名称">
              <el-input v-model="generalSettings.systemName" placeholder="请输入系统名称" />
            </el-form-item>
            <el-form-item label="系统描述">
              <el-input
                v-model="generalSettings.systemDescription"
                type="textarea"
                :rows="3"
                placeholder="请输入系统描述"
              />
            </el-form-item>
            <el-form-item label="默认语言">
              <el-select v-model="generalSettings.defaultLanguage" style="width: 200px">
                <el-option label="简体中文" value="zh-CN" />
                <el-option label="English" value="en-US" />
                <el-option label="日本語" value="ja-JP" />
              </el-select>
            </el-form-item>
            <el-form-item label="时区设置">
              <el-select v-model="generalSettings.timezone" style="width: 200px">
                <el-option label="北京时间 (UTC+8)" value="Asia/Shanghai" />
                <el-option label="东京时间 (UTC+9)" value="Asia/Tokyo" />
                <el-option label="纽约时间 (UTC-5)" value="America/New_York" />
                <el-option label="伦敦时间 (UTC+0)" value="Europe/London" />
              </el-select>
            </el-form-item>
            <el-form-item label="自动保存">
              <el-switch v-model="generalSettings.autoSave" />
              <span class="form-tip">开启后系统将自动保存您的操作</span>
            </el-form-item>
            <el-form-item label="保存间隔">
              <el-input-number
                v-model="generalSettings.saveInterval"
                :min="1"
                :max="60"
                :disabled="!generalSettings.autoSave"
                style="width: 120px"
              />
              <span class="form-tip">分钟</span>
            </el-form-item>
          </el-form>
        </div>
        
        <!-- 外观设置 -->
        <div v-if="activeTab === 'appearance'" class="settings-panel">
          <h2 class="panel-title">外观设置</h2>
          <el-form :model="appearanceSettings" label-width="120px">
            <el-form-item label="主题模式">
              <el-radio-group v-model="appearanceSettings.theme">
                <el-radio label="light">浅色模式</el-radio>
                <el-radio label="dark">深色模式</el-radio>
                <el-radio label="auto">跟随系统</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="主色调">
              <div class="color-picker-group">
                <div
                  v-for="color in themeColors"
                  :key="color.value"
                  class="color-option"
                  :class="{ active: appearanceSettings.primaryColor === color.value }"
                  :style="{ backgroundColor: color.value }"
                  @click="appearanceSettings.primaryColor = color.value"
                >
                  <el-icon v-if="appearanceSettings.primaryColor === color.value">
                    <Check />
                  </el-icon>
                </div>
              </div>
            </el-form-item>
            <el-form-item label="侧边栏宽度">
              <el-slider
                v-model="appearanceSettings.sidebarWidth"
                :min="200"
                :max="300"
                :step="10"
                show-input
                style="width: 300px"
              />
            </el-form-item>
            <el-form-item label="页面动画">
              <el-switch v-model="appearanceSettings.pageAnimation" />
              <span class="form-tip">开启页面切换动画效果</span>
            </el-form-item>
            <el-form-item label="紧凑模式">
              <el-switch v-model="appearanceSettings.compactMode" />
              <span class="form-tip">减少组件间距，显示更多内容</span>
            </el-form-item>
          </el-form>
        </div>
        
        <!-- 安全设置 -->
        <div v-if="activeTab === 'security'" class="settings-panel">
          <h2 class="panel-title">安全设置</h2>
          <el-form :model="securitySettings" label-width="120px">
            <el-form-item label="登录验证">
              <el-switch v-model="securitySettings.twoFactorAuth" />
              <span class="form-tip">开启双因子认证</span>
            </el-form-item>
            <el-form-item label="会话超时">
              <el-input-number
                v-model="securitySettings.sessionTimeout"
                :min="30"
                :max="1440"
                style="width: 120px"
              />
              <span class="form-tip">分钟</span>
            </el-form-item>
            <el-form-item label="密码策略">
              <el-checkbox-group v-model="securitySettings.passwordPolicy">
                <el-checkbox label="minLength">最少8位字符</el-checkbox>
                <el-checkbox label="requireNumber">包含数字</el-checkbox>
                <el-checkbox label="requireSpecial">包含特殊字符</el-checkbox>
                <el-checkbox label="requireUpper">包含大写字母</el-checkbox>
              </el-checkbox-group>
            </el-form-item>
            <el-form-item label="IP白名单">
              <el-input
                v-model="securitySettings.ipWhitelist"
                type="textarea"
                :rows="3"
                placeholder="请输入IP地址，每行一个"
              />
            </el-form-item>
            <el-form-item label="操作日志">
              <el-switch v-model="securitySettings.operationLog" />
              <span class="form-tip">记录用户操作日志</span>
            </el-form-item>
          </el-form>
        </div>
        
        <!-- 通知设置 -->
        <div v-if="activeTab === 'notification'" class="settings-panel">
          <h2 class="panel-title">通知设置</h2>
          <el-form :model="notificationSettings" label-width="120px">
            <el-form-item label="系统通知">
              <el-switch v-model="notificationSettings.systemNotification" />
              <span class="form-tip">接收系统重要通知</span>
            </el-form-item>
            <el-form-item label="邮件通知">
              <el-switch v-model="notificationSettings.emailNotification" />
              <span class="form-tip">通过邮件接收通知</span>
            </el-form-item>
            <el-form-item label="通知邮箱">
              <el-input
                v-model="notificationSettings.notificationEmail"
                :disabled="!notificationSettings.emailNotification"
                placeholder="请输入通知邮箱"
              />
            </el-form-item>
            <el-form-item label="通知类型">
              <el-checkbox-group v-model="notificationSettings.notificationTypes">
                <el-checkbox label="error">错误通知</el-checkbox>
                <el-checkbox label="warning">警告通知</el-checkbox>
                <el-checkbox label="info">信息通知</el-checkbox>
                <el-checkbox label="success">成功通知</el-checkbox>
              </el-checkbox-group>
            </el-form-item>
            <el-form-item label="免打扰时间">
              <el-time-picker
                v-model="notificationSettings.quietHours"
                is-range
                range-separator="至"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                placeholder="选择时间范围"
              />
            </el-form-item>
          </el-form>
        </div>
        
        <!-- 备份设置 -->
        <div v-if="activeTab === 'backup'" class="settings-panel">
          <h2 class="panel-title">备份设置</h2>
          <el-form :model="backupSettings" label-width="120px">
            <el-form-item label="自动备份">
              <el-switch v-model="backupSettings.autoBackup" />
              <span class="form-tip">定期自动备份数据</span>
            </el-form-item>
            <el-form-item label="备份频率">
              <el-select
                v-model="backupSettings.backupFrequency"
                :disabled="!backupSettings.autoBackup"
                style="width: 200px"
              >
                <el-option label="每日" value="daily" />
                <el-option label="每周" value="weekly" />
                <el-option label="每月" value="monthly" />
              </el-select>
            </el-form-item>
            <el-form-item label="备份时间">
              <el-time-picker
                v-model="backupSettings.backupTime"
                :disabled="!backupSettings.autoBackup"
                placeholder="选择备份时间"
              />
            </el-form-item>
            <el-form-item label="保留天数">
              <el-input-number
                v-model="backupSettings.retentionDays"
                :min="1"
                :max="365"
                :disabled="!backupSettings.autoBackup"
                style="width: 120px"
              />
              <span class="form-tip">天</span>
            </el-form-item>
            <el-form-item label="备份位置">
              <el-input
                v-model="backupSettings.backupPath"
                :disabled="!backupSettings.autoBackup"
                placeholder="请输入备份路径"
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="createBackup">
                <el-icon><Download /></el-icon>
                立即备份
              </el-button>
              <el-button @click="restoreBackup">
                <el-icon><Upload /></el-icon>
                恢复备份
              </el-button>
            </el-form-item>
          </el-form>
        </div>
        
        <!-- 关于系统 -->
        <div v-if="activeTab === 'about'" class="settings-panel">
          <h2 class="panel-title">关于系统</h2>
          <div class="about-content">
            <div class="system-info">
              <div class="info-item">
                <span class="label">系统名称</span>
                <span class="value">低代码平台</span>
              </div>
              <div class="info-item">
                <span class="label">版本号</span>
                <span class="value">v1.0.0</span>
              </div>
              <div class="info-item">
                <span class="label">构建时间</span>
                <span class="value">2024-01-15 14:30:00</span>
              </div>
              <div class="info-item">
                <span class="label">运行环境</span>
                <span class="value">Node.js v18.17.0</span>
              </div>
              <div class="info-item">
                <span class="label">前端框架</span>
                <span class="value">Vue 3.4.0</span>
              </div>
              <div class="info-item">
                <span class="label">UI组件库</span>
                <span class="value">Element Plus 2.4.4</span>
              </div>
            </div>
            
            <div class="system-stats">
              <h3>系统统计</h3>
              <div class="stats-grid">
                <div class="stat-item">
                  <div class="stat-value">1,250</div>
                  <div class="stat-label">用户数量</div>
                </div>
                <div class="stat-item">
                  <div class="stat-value">5,680</div>
                  <div class="stat-label">页面数量</div>
                </div>
                <div class="stat-item">
                  <div class="stat-value">12,450</div>
                  <div class="stat-label">组件数量</div>
                </div>
                <div class="stat-item">
                  <div class="stat-value">98.5%</div>
                  <div class="stat-label">系统可用性</div>
                </div>
              </div>
            </div>
            
            <div class="system-actions">
              <el-button type="primary" @click="checkUpdate">
                <el-icon><Refresh /></el-icon>
                检查更新
              </el-button>
              <el-button @click="exportLogs">
                <el-icon><Download /></el-icon>
                导出日志
              </el-button>
              <el-button @click="clearCache">
                <el-icon><Delete /></el-icon>
                清理缓存
              </el-button>
            </div>
          </div>
        </div>
        
        <!-- 操作按钮 -->
        <div class="settings-actions">
          <el-button @click="resetSettings">重置设置</el-button>
          <el-button type="primary" @click="saveSettings">保存设置</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 响应式数据
const activeTab = ref('general')

// 基本设置
const generalSettings = ref({
  systemName: '低代码平台',
  systemDescription: '基于Vue3和Element Plus的低代码开发平台',
  defaultLanguage: 'zh-CN',
  timezone: 'Asia/Shanghai',
  autoSave: true,
  saveInterval: 5
})

// 外观设置
const appearanceSettings = ref({
  theme: 'light',
  primaryColor: '#409eff',
  sidebarWidth: 240,
  pageAnimation: true,
  compactMode: false
})

// 安全设置
const securitySettings = ref({
  twoFactorAuth: false,
  sessionTimeout: 120,
  passwordPolicy: ['minLength', 'requireNumber'],
  ipWhitelist: '',
  operationLog: true
})

// 通知设置
const notificationSettings = ref({
  systemNotification: true,
  emailNotification: false,
  notificationEmail: '',
  notificationTypes: ['error', 'warning'],
  quietHours: null
})

// 备份设置
const backupSettings = ref({
  autoBackup: true,
  backupFrequency: 'daily',
  backupTime: null,
  retentionDays: 30,
  backupPath: '/backup'
})

// 主题颜色
const themeColors = ref([
  { value: '#409eff', label: '蓝色' },
  { value: '#67c23a', label: '绿色' },
  { value: '#e6a23c', label: '橙色' },
  { value: '#f56c6c', label: '红色' },
  { value: '#909399', label: '灰色' },
  { value: '#9c27b0', label: '紫色' }
])

// 处理标签选择
const handleTabSelect = (key: string) => {
  activeTab.value = key
}

// 保存设置
const saveSettings = () => {
  // 这里可以调用API保存设置
  ElMessage.success('设置保存成功')
}

// 重置设置
const resetSettings = async () => {
  try {
    await ElMessageBox.confirm('确定要重置所有设置吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    // 重置所有设置
    generalSettings.value = {
      systemName: '低代码平台',
      systemDescription: '基于Vue3和Element Plus的低代码开发平台',
      defaultLanguage: 'zh-CN',
      timezone: 'Asia/Shanghai',
      autoSave: true,
      saveInterval: 5
    }
    
    appearanceSettings.value = {
      theme: 'light',
      primaryColor: '#409eff',
      sidebarWidth: 240,
      pageAnimation: true,
      compactMode: false
    }
    
    securitySettings.value = {
      twoFactorAuth: false,
      sessionTimeout: 120,
      passwordPolicy: ['minLength', 'requireNumber'],
      ipWhitelist: '',
      operationLog: true
    }
    
    notificationSettings.value = {
      systemNotification: true,
      emailNotification: false,
      notificationEmail: '',
      notificationTypes: ['error', 'warning'],
      quietHours: null
    }
    
    backupSettings.value = {
      autoBackup: true,
      backupFrequency: 'daily',
      backupTime: null,
      retentionDays: 30,
      backupPath: '/backup'
    }
    
    ElMessage.success('设置已重置')
  } catch {
    // 用户取消
  }
}

// 创建备份
const createBackup = () => {
  ElMessage.info('正在创建备份...')
  // 模拟备份过程
  setTimeout(() => {
    ElMessage.success('备份创建成功')
  }, 2000)
}

// 恢复备份
const restoreBackup = () => {
  ElMessage.info('恢复备份功能开发中...')
}

// 检查更新
const checkUpdate = () => {
  ElMessage.info('正在检查更新...')
  // 模拟检查更新
  setTimeout(() => {
    ElMessage.success('当前已是最新版本')
  }, 1500)
}

// 导出日志
const exportLogs = () => {
  ElMessage.info('正在导出日志...')
  // 模拟导出过程
  setTimeout(() => {
    ElMessage.success('日志导出成功')
  }, 1000)
}

// 清理缓存
const clearCache = async () => {
  try {
    await ElMessageBox.confirm('确定要清理缓存吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    ElMessage.info('正在清理缓存...')
    // 模拟清理过程
    setTimeout(() => {
      ElMessage.success('缓存清理成功')
    }, 1000)
  } catch {
    // 用户取消
  }
}

onMounted(() => {
  console.log('Settings page mounted')
})
</script>

<style lang="scss" scoped>
.settings-page {
  .page-header {
    margin-bottom: 24px;
    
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
  
  .settings-content {
    display: flex;
    gap: 20px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    
    .settings-sidebar {
      width: 240px;
      background: #f8f9fa;
      border-right: 1px solid #e4e7ed;
      
      .settings-menu {
        border: none;
        background: transparent;
        
        .el-menu-item {
          height: 50px;
          line-height: 50px;
          border-radius: 0;
          
          &:hover {
            background: #e6f7ff;
          }
          
          &.is-active {
            background: #409eff;
            color: #fff;
          }
        }
      }
    }
    
    .settings-main {
      flex: 1;
      padding: 24px;
      
      .settings-panel {
        .panel-title {
          font-size: 18px;
          font-weight: 600;
          color: #303133;
          margin-bottom: 24px;
          padding-bottom: 12px;
          border-bottom: 1px solid #e4e7ed;
        }
        
        .el-form {
          .el-form-item {
            margin-bottom: 24px;
            
            .form-tip {
              margin-left: 12px;
              font-size: 12px;
              color: #909399;
            }
          }
        }
        
        .color-picker-group {
          display: flex;
          gap: 12px;
          
          .color-option {
            width: 32px;
            height: 32px;
            border-radius: 6px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 2px solid transparent;
            transition: all 0.3s;
            
            &:hover {
              transform: scale(1.1);
            }
            
            &.active {
              border-color: #303133;
            }
            
            .el-icon {
              color: #fff;
              font-size: 16px;
            }
          }
        }
        
        .about-content {
          .system-info {
            margin-bottom: 32px;
            
            .info-item {
              display: flex;
              justify-content: space-between;
              align-items: center;
              padding: 12px 0;
              border-bottom: 1px solid #f0f0f0;
              
              &:last-child {
                border-bottom: none;
              }
              
              .label {
                font-size: 14px;
                color: #606266;
              }
              
              .value {
                font-size: 14px;
                color: #303133;
                font-weight: 500;
              }
            }
          }
          
          .system-stats {
            margin-bottom: 32px;
            
            h3 {
              font-size: 16px;
              font-weight: 600;
              color: #303133;
              margin-bottom: 16px;
            }
            
            .stats-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
              gap: 16px;
              
              .stat-item {
                text-align: center;
                padding: 16px;
                background: #f8f9fa;
                border-radius: 8px;
                
                .stat-value {
                  font-size: 24px;
                  font-weight: 600;
                  color: #409eff;
                  margin-bottom: 4px;
                }
                
                .stat-label {
                  font-size: 12px;
                  color: #909399;
                }
              }
            }
          }
          
          .system-actions {
            display: flex;
            gap: 12px;
          }
        }
      }
      
      .settings-actions {
        margin-top: 32px;
        padding-top: 24px;
        border-top: 1px solid #e4e7ed;
        display: flex;
        justify-content: flex-end;
        gap: 12px;
      }
    }
  }
}

@media (max-width: 768px) {
  .settings-content {
    flex-direction: column;
    
    .settings-sidebar {
      width: 100%;
      height: auto;
      
      .settings-menu {
        display: flex;
        overflow-x: auto;
        
        .el-menu-item {
          white-space: nowrap;
          min-width: 120px;
        }
      }
    }
    
    .settings-main {
      padding: 16px;
    }
  }
}
</style>
