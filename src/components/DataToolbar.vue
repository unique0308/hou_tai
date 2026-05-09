<script setup>
import { RefreshCw, Maximize2, Grid2X2, Download } from 'lucide-vue-next'

defineProps({
  loading: Boolean,
})

const emit = defineEmits(['refresh', 'download', 'density'])
</script>

<template>
  <div class="data-toolbar">
    <el-tooltip content="刷新">
      <button class="tool-btn" title="刷新" aria-label="刷新" @click="emit('refresh')">
        <RefreshCw :class="{ spin: loading }" :size="15" />
      </button>
    </el-tooltip>
    <el-tooltip content="全屏">
      <button class="tool-btn" title="全屏" aria-label="全屏">
        <Maximize2 :size="15" />
      </button>
    </el-tooltip>
    <el-tooltip content="密度/列设置">
      <button class="tool-btn" title="密度/列设置" aria-label="密度/列设置" @click="emit('density')">
        <Grid2X2 :size="15" />
      </button>
    </el-tooltip>
    <el-tooltip content="下载 CSV">
      <button class="tool-btn" title="下载 CSV" aria-label="下载 CSV" @click="emit('download')">
        <Download :size="15" />
      </button>
    </el-tooltip>
  </div>
</template>

<style scoped>
.data-toolbar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  height: 42px;
  padding: 0 8px;
}

.tool-btn {
  width: 28px;
  height: 28px;
  border: 1px solid #dfe5ee;
  background: #fff;
  border-radius: 50%;
  color: #546173;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.tool-btn:hover {
  border-color: #409eff;
  color: #1d7fed;
}

.spin {
  animation: spin 0.9s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
