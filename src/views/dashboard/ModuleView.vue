<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Download, Plus, RefreshCw, Search, Settings, Sparkles } from 'lucide-vue-next'
import { findMenuById } from '../../mock/menus'
import { sectionCopy, sectionTables, toolCards } from '../../mock/modules'

const route = useRoute()
const loading = ref(false)
const keyword = ref('')
const section = computed(() => route.path.split('/')[1] || 'home')
const currentMenu = computed(() => findMenuById(route.params.id))
const copy = computed(() => {
  const base = sectionCopy[section.value] || sectionCopy.home
  return {
    ...base,
    title: currentMenu.value?.title || base.title,
    tag: currentMenu.value?.tag || base.tag,
  }
})
const rows = computed(() => sectionTables[section.value] || sectionTables.home)

watch(section, () => {
  keyword.value = ''
})

function refresh() {
  loading.value = true
  window.setTimeout(() => {
    loading.value = false
    ElMessage.success('已刷新')
  }, 420)
}

function action(label) {
  ElMessage.success(`${label} 已加入模拟流程`)
}
</script>

<template>
  <section class="module-page">
    <header class="page-head">
      <div class="title-line">
        <h1>{{ copy.title }}</h1>
        <el-tag type="danger" effect="light" size="small">{{ copy.tag }}</el-tag>
      </div>
      <div class="head-meta">
        <span>2026-05-07 10:58:05</span>
        <el-button :icon="Settings" size="small" />
      </div>
    </header>

    <div class="module-toolbar">
      <el-input v-model="keyword" size="large" placeholder="请输入" class="toolbar-search">
        <template #prefix><Search :size="13" /></template>
      </el-input>
      <el-button type="primary" size="large" :icon="Plus" @click="action('新增')">新增</el-button>
      <el-button size="large" :icon="RefreshCw" :loading="loading" @click="refresh">刷新</el-button>
      <el-button size="large" :icon="Download" @click="action('导出')">导出</el-button>
    </div>

    <div class="module-content">
      <div class="metric-row">
        <div v-for="metric in copy.metrics" :key="metric[0]" class="metric-card">
          <span>{{ metric[0] }}</span>
          <strong>{{ metric[1] }}</strong>
          <em>{{ metric[2] }}</em>
        </div>
      </div>

      <div class="quick-grid">
        <button v-for="card in toolCards" :key="card" @click="action(card)">
          <Sparkles :size="15" />
          <span>{{ card }}</span>
        </button>
      </div>

      <div class="table-panel">
        <el-table :data="rows" border height="100%">
          <el-table-column prop="name" :label="section === 'manage' ? '名称/账号' : '名称'" min-width="190" />
          <el-table-column prop="owner" label="负责人/归属" width="150" />
          <el-table-column prop="status" label="状态" width="120">
            <template #default="{ row }">
              <el-tag size="small" :type="row.status.includes('停用') ? 'info' : 'success'">
                {{ row.status }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="time" label="更新时间/版本" width="180" />
          <el-table-column label="操作" width="170" fixed="right">
            <template #default>
              <el-button link type="primary" size="small">查看</el-button>
              <el-button link type="primary" size="small">编辑</el-button>
              <el-button link type="primary" size="small">更多</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </section>
</template>

<style scoped>
.module-page {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.page-head,
.module-toolbar {
  background: #fff;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #eef1f5;
}

.page-head {
  height: 48px;
  justify-content: space-between;
  padding: 0 16px;
}

.title-line,
.head-meta {
  display: flex;
  align-items: center;
  gap: 10px;
}

h1 {
  margin: 0;
  font-size: 16px;
  color: #1f2937;
  font-weight: 700;
}

.head-meta {
  color: #8a96a8;
}

.module-toolbar {
  min-height: 58px;
  gap: 8px;
  padding: 8px;
}

.toolbar-search {
  width: 240px;
  flex: 0 0 240px;
}

.module-content {
  margin: 8px;
  padding: 12px;
  flex: 1;
  min-height: 0;
  background: #fff;
  border: 1px solid #eef1f5;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.metric-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.metric-card {
  height: 96px;
  border: 1px solid #e7ebf2;
  background: #fbfcfe;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.metric-card span {
  color: #6b7688;
}

.metric-card strong {
  font-size: 24px;
  color: #172a50;
}

.metric-card em {
  color: #1f9d66;
  font-style: normal;
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 8px;
}

.quick-grid button {
  height: 40px;
  border: 1px solid #dfe6f1;
  background: #fff;
  color: #334155;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
}

.quick-grid button:hover {
  color: #1d7fed;
  border-color: #9cc8ff;
}

.table-panel {
  flex: 1;
  min-height: 260px;
}

.table-panel :deep(.el-table__header th) {
  height: 48px;
  font-size: 14px;
}

.table-panel :deep(.el-table__row td) {
  height: 48px;
  font-size: 14px;
}
</style>
