<script setup>
import { computed } from 'vue'
import { columns, makeSummary } from '../mock/tableData'

const props = defineProps({
  rows: {
    type: Array,
    required: true,
  },
  page: {
    type: Number,
    required: true,
  },
  pageSize: {
    type: Number,
    required: true,
  },
  dense: Boolean,
})

const emit = defineEmits(['update:page', 'update:pageSize'])

const pagedRows = computed(() => {
  const start = (props.page - 1) * props.pageSize
  return props.rows.slice(start, start + props.pageSize)
})

function summaryMethod({ columns: tableColumns }) {
  const summary = makeSummary(props.rows)
  return tableColumns.map((column, index) => {
    if (index === 0) return '合计'
    return summary[column.property] || ''
  })
}
</script>

<template>
  <div class="table-wrap" :class="{ dense }">
    <el-table
      :data="pagedRows"
      border
      show-summary
      :summary-method="summaryMethod"
      height="100%"
      class="report-table"
    >
      <el-table-column
        v-for="column in columns"
        :key="column.prop"
        :prop="column.prop"
        :label="column.label"
        :width="column.width"
        :fixed="column.fixed"
        :align="column.align || 'left'"
        :sortable="column.sortable"
      />
    </el-table>
  </div>

  <div class="pagination-bar">
    <el-pagination
      :current-page="page"
      :page-size="pageSize"
      :page-sizes="[7, 10, 20, 50]"
      :total="rows.length"
      size="large"
      layout="prev, pager, next, sizes, jumper, total"
      @update:current-page="emit('update:page', $event)"
      @update:page-size="emit('update:pageSize', $event)"
    />
  </div>
</template>

<style scoped>
.table-wrap {
  height: calc(100vh - 224px);
  min-height: 430px;
  background: #fff;
  border-top: 1px solid #edf0f5;
}

.table-wrap.dense :deep(.el-table .cell) {
  line-height: 16px;
}

.table-wrap.dense :deep(.el-table__cell) {
  padding: 4px 0;
}

.report-table {
  width: 100%;
}

.pagination-bar {
  height: 60px;
  padding: 0 18px;
  background: #fff;
  border-top: 1px solid #edf0f5;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.report-table :deep(.el-table__header th) {
  height: 48px;
  font-size: 14px;
}

.report-table :deep(.el-table__row td) {
  height: 48px;
  font-size: 14px;
}
</style>
