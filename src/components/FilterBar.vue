<script setup>
import { Filter } from 'lucide-vue-next'
import { products } from '../mock/tableData'

const model = defineModel({ required: true })
const emit = defineEmits(['search', 'reset'])
</script>

<template>
  <div class="filter-bar">
    <el-button class="filter-icon" :icon="Filter" size="large" />
    <el-select v-model="model.dimension" size="large" class="dimension">
      <template #prefix>维度：</template>
      <el-option label="日期" value="date" />
      <el-option label="国家" value="country" />
      <el-option label="渠道" value="channel" />
    </el-select>
    <el-date-picker
      v-model="model.range"
      type="daterange"
      size="large"
      start-placeholder="开始日期"
      end-placeholder="结束日期"
      range-separator="~"
      value-format="YYYY-MM-DD"
      class="date-range"
      :style="{ width: '300px', flex: '0 0 300px' }"
    />
    <el-select v-model="model.product" size="large" class="product" clearable placeholder="请选择产品">
      <template #prefix>产品：</template>
      <el-option v-for="product in products" :key="product" :label="product" :value="product" />
    </el-select>
    <el-button size="large" @click="emit('reset')">重置</el-button>
    <el-button type="primary" size="large" @click="emit('search')">查询</el-button>
  </div>
</template>

<style scoped>
.filter-bar {
  min-height: 58px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background: #fff;
  border-top: 1px solid #eef1f5;
  border-bottom: 1px solid #eef1f5;
}

.filter-icon {
  width: 40px;
  min-width: 40px;
  padding: 0;
}

.dimension {
  width: 200px;
  flex: 0 0 200px;
}

.date-range {
  width: 300px !important;
  flex: 0 0 300px !important;
}

.product {
  width: 200px;
  flex: 0 0 200px;
}

:deep(.el-input__wrapper),
:deep(.el-select__wrapper) {
  min-height: 34px;
}
</style>
