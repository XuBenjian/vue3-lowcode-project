<template>
  <div class="dashboard">
    <div class="dashboard-header">
      <h1 class="page-title">工作台</h1>
      <p class="page-subtitle">欢迎使用低代码平台，开始您的创作之旅</p>
    </div>
    
    <!-- 统计卡片 -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon size="24" color="#409eff">
            <Grid />
          </el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.components }}</div>
          <div class="stat-label">组件数量</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon size="24" color="#67c23a">
            <Document />
          </el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.pages }}</div>
          <div class="stat-label">页面数量</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon size="24" color="#e6a23c">
            <Database />
          </el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.dataSources }}</div>
          <div class="stat-label">数据源</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon size="24" color="#f56c6c">
            <Edit />
          </el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.forms }}</div>
          <div class="stat-label">表单数量</div>
        </div>
      </div>
    </div>
    
    <!-- 快速操作 -->
    <div class="quick-actions">
      <h2 class="section-title">快速操作</h2>
      <div class="action-grid">
        <div class="action-card" @click="navigateTo('/components')">
          <div class="action-icon">
            <el-icon size="32" color="#409eff">
              <Grid />
            </el-icon>
          </div>
          <div class="action-title">组件库</div>
          <div class="action-desc">管理和配置组件</div>
        </div>
        
        <div class="action-card" @click="navigateTo('/page-designer')">
          <div class="action-icon">
            <el-icon size="32" color="#67c23a">
              <Edit />
            </el-icon>
          </div>
          <div class="action-title">页面设计器</div>
          <div class="action-desc">可视化页面设计</div>
        </div>
        
        <div class="action-card" @click="navigateTo('/data-source')">
          <div class="action-icon">
            <el-icon size="32" color="#e6a23c">
              <Database />
            </el-icon>
          </div>
          <div class="action-title">数据源管理</div>
          <div class="action-desc">配置数据连接</div>
        </div>
        
        <div class="action-card" @click="navigateTo('/form-designer')">
          <div class="action-icon">
            <el-icon size="32" color="#f56c6c">
              <Document />
            </el-icon>
          </div>
          <div class="action-title">表单设计器</div>
          <div class="action-desc">快速创建表单</div>
        </div>
      </div>
    </div>
    
    <!-- 最近项目 -->
    <div class="recent-projects">
      <h2 class="section-title">最近项目</h2>
      <div class="project-list">
        <div
          v-for="project in recentProjects"
          :key="project.id"
          class="project-item"
        >
          <div class="project-info">
            <div class="project-name">{{ project.name }}</div>
            <div class="project-desc">{{ project.description }}</div>
            <div class="project-meta">
              <span class="project-time">{{ project.updateTime }}</span>
              <span class="project-status" :class="project.status">
                {{ getStatusText(project.status) }}
              </span>
            </div>
          </div>
          <div class="project-actions">
            <el-button type="primary" size="small" @click="openProject(project)">
              打开
            </el-button>
            <el-button size="small" @click="editProject(project)">
              编辑
            </el-button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 系统信息 -->
    <div class="system-info">
      <h2 class="section-title">系统信息</h2>
      <div class="info-grid">
        <div class="info-item">
          <span class="info-label">平台版本</span>
          <span class="info-value">v1.0.0</span>
        </div>
        <div class="info-item">
          <span class="info-label">Vue版本</span>
          <span class="info-value">v3.4.0</span>
        </div>
        <div class="info-item">
          <span class="info-label">Element Plus</span>
          <span class="info-value">v2.4.4</span>
        </div>
        <div class="info-item">
          <span class="info-label">运行时间</span>
          <span class="info-value">{{ systemInfo.uptime }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()

// 统计数据
const stats = ref({
  components: 25,
  pages: 12,
  dataSources: 8,
  forms: 15
})

// 最近项目
const recentProjects = ref([
  {
    id: '1',
    name: '用户管理系统',
    description: '企业用户权限管理平台',
    updateTime: '2024-01-15 14:30',
    status: 'active'
  },
  {
    id: '2',
    name: '数据报表系统',
    description: '业务数据可视化报表',
    updateTime: '2024-01-14 09:15',
    status: 'draft'
  },
  {
    id: '3',
    name: '订单管理系统',
    description: '电商订单处理流程',
    updateTime: '2024-01-13 16:45',
    status: 'completed'
  }
])

// 系统信息
const systemInfo = ref({
  uptime: '2天 5小时 30分钟'
})

// 获取状态文本
const getStatusText = (status: string) => {
  const statusMap: Record<string, string> = {
    active: '进行中',
    draft: '草稿',
    completed: '已完成'
  }
  return statusMap[status] || '未知'
}

// 导航到指定页面
const navigateTo = (path: string) => {
  router.push(path)
}

// 打开项目
const openProject = (project: any) => {
  ElMessage.success(`打开项目: ${project.name}`)
  // 这里可以跳转到项目详情页
}

// 编辑项目
const editProject = (project: any) => {
  ElMessage.info(`编辑项目: ${project.name}`)
  // 这里可以跳转到项目编辑页
}

onMounted(() => {
  // 模拟加载数据
  console.log('Dashboard mounted')
})
</script>

<style lang="scss" scoped>
.dashboard {
  .dashboard-header {
    margin-bottom: 32px;
    
    .page-title {
      font-size: 28px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 8px;
    }
    
    .page-subtitle {
      font-size: 16px;
      color: #909399;
      margin: 0;
    }
  }
  
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    margin-bottom: 32px;
    
    .stat-card {
      background: #fff;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
      display: flex;
      align-items: center;
      gap: 16px;
      transition: transform 0.3s, box-shadow 0.3s;
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
      }
      
      .stat-icon {
        width: 48px;
        height: 48px;
        border-radius: 12px;
        background: #f5f7fa;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .stat-content {
        .stat-value {
          font-size: 24px;
          font-weight: 600;
          color: #303133;
          line-height: 1;
          margin-bottom: 4px;
        }
        
        .stat-label {
          font-size: 14px;
          color: #909399;
        }
      }
    }
  }
  
  .quick-actions {
    margin-bottom: 32px;
    
    .section-title {
      font-size: 20px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 20px;
    }
    
    .action-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      
      .action-card {
        background: #fff;
        border-radius: 12px;
        padding: 24px;
        text-align: center;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
        cursor: pointer;
        transition: all 0.3s;
        
        &:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }
        
        .action-icon {
          margin-bottom: 16px;
        }
        
        .action-title {
          font-size: 16px;
          font-weight: 600;
          color: #303133;
          margin-bottom: 8px;
        }
        
        .action-desc {
          font-size: 14px;
          color: #909399;
        }
      }
    }
  }
  
  .recent-projects {
    margin-bottom: 32px;
    
    .section-title {
      font-size: 20px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 20px;
    }
    
    .project-list {
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      
      .project-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 20px 24px;
        border-bottom: 1px solid #f0f0f0;
        
        &:last-child {
          border-bottom: none;
        }
        
        &:hover {
          background: #fafafa;
        }
        
        .project-info {
          flex: 1;
          
          .project-name {
            font-size: 16px;
            font-weight: 600;
            color: #303133;
            margin-bottom: 4px;
          }
          
          .project-desc {
            font-size: 14px;
            color: #606266;
            margin-bottom: 8px;
          }
          
          .project-meta {
            display: flex;
            align-items: center;
            gap: 16px;
            
            .project-time {
              font-size: 12px;
              color: #909399;
            }
            
            .project-status {
              font-size: 12px;
              padding: 2px 8px;
              border-radius: 4px;
              
              &.active {
                background: #e1f3d8;
                color: #67c23a;
              }
              
              &.draft {
                background: #fdf6ec;
                color: #e6a23c;
              }
              
              &.completed {
                background: #f0f9ff;
                color: #409eff;
              }
            }
          }
        }
        
        .project-actions {
          display: flex;
          gap: 8px;
        }
      }
    }
  }
  
  .system-info {
    .section-title {
      font-size: 20px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 20px;
    }
    
    .info-grid {
      background: #fff;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      
      .info-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 0;
        border-bottom: 1px solid #f0f0f0;
        
        &:last-child {
          border-bottom: none;
        }
        
        .info-label {
          font-size: 14px;
          color: #606266;
        }
        
        .info-value {
          font-size: 14px;
          font-weight: 500;
          color: #303133;
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .dashboard {
    .stats-grid {
      grid-template-columns: 1fr;
    }
    
    .action-grid {
      grid-template-columns: repeat(2, 1fr);
    }
    
    .project-item {
      flex-direction: column;
      align-items: flex-start;
      gap: 16px;
      
      .project-actions {
        width: 100%;
        justify-content: flex-end;
      }
    }
    
    .info-grid {
      grid-template-columns: 1fr;
    }
  }
}
</style>
