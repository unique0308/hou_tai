<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Save, Sparkles } from 'lucide-vue-next'
import FilterBar from '../../components/FilterBar.vue'
import DataToolbar from '../../components/DataToolbar.vue'
import ReportTable from '../../components/ReportTable.vue'
import { findMenuById } from '../../mock/menus'
import { columns, makeRows } from '../../mock/tableData'

const route = useRoute()
const currentId = computed(() => route.params.id || 'app-new-user')
const currentMenu = computed(() => findMenuById(currentId.value))
const seed = ref(0)
const rows = ref(makeRows(seed.value))
const page = ref(1)
const pageSize = ref(20)
const loading = ref(false)
const dense = ref(false)

const filters = reactive({
  dimension: 'date',
  range: ['2026-04-30', '2026-05-06'],
  product: '',
})

watch(currentId, () => {
  seed.value += 1
  rows.value = makeRows(seed.value)
  page.value = 1
})

function search() {
  loading.value = true
  window.setTimeout(() => {
    seed.value += 1
    rows.value = makeRows(seed.value)
    page.value = 1
    loading.value = false
    ElMessage.success('查询完成')
  }, 450)
}

function reset() {
  filters.dimension = 'date'
  filters.range = ['2026-04-30', '2026-05-06']
  filters.product = ''
  seed.value = 0
  rows.value = makeRows(seed.value)
  page.value = 1
}

function refresh() {
  search()
}

function downloadCsv() {
  const headers = columns.map((column) => column.label)
  const body = rows.value.map((row) => columns.map((column) => row[column.prop]).join(','))
  const csv = [headers.join(','), ...body].join('\n')
  const blob = new Blob([`\ufeff${csv}`], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${currentMenu.value.title}.csv`
  link.click()
  URL.revokeObjectURL(url)
}
</script>

<template>
  <section class="dashboard-page">
    <header class="page-head">
      <div class="title-line">
        <h1>{{ currentMenu.title }}</h1>
        <el-tag type="danger" effect="light" size="small">{{ currentMenu.tag }}</el-tag>
      </div>
      <div class="head-meta">
        <span>2026-05-07 10:58:05</span>
        <el-button :icon="Save" size="small" />
      </div>
    </header>

    <FilterBar v-model="filters" @search="search" @reset="reset" />

    <div class="content-panel">
      <DataToolbar
        :loading="loading"
        @refresh="refresh"
        @download="downloadCsv"
        @density="dense = !dense"
      />
      <ReportTable
        v-model:page="page"
        v-model:page-size="pageSize"
        :rows="rows"
        :dense="dense"
      />
      <div class="float-actions">
        <button title="应用中心"><Sparkles :size="15" /></button>
        <button title="助手">A</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.dashboard-page {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.page-head {
  height: 48px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  border-bottom: 1px solid #eef1f5;
}

.title-line {
  display: flex;
  align-items: center;
  gap: 12px;
}

h1 {
  margin: 0;
  font-size: 16px;
  color: #1f2937;
  font-weight: 700;
  letter-spacing: 0;
}

.head-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #8a96a8;
}

.content-panel {
  margin: 8px;
  flex: 1;
  min-height: 0;
  background: #fff;
  border: 1px solid #eef1f5;
  position: relative;
  display: flex;
  flex-direction: column;
}

.float-actions {
  position: absolute;
  right: -7px;
  bottom: 138px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.float-actions button {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 0;
  background: #fff;
  box-shadow: 0 3px 12px rgba(148, 163, 184, 0.25);
  color: #ee7ea3;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  cursor: pointer;
}
</style>
