<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Download, HelpCircle, Type, ChevronDown } from 'lucide-vue-next'
import { topTabs } from '../mock/menus'
import { useAuthStore } from '../stores/auth'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const activeTop = computed(() => {
  const segment = route.path.split('/')[1]
  if (['home', 'product', 'tool', 'manage'].includes(segment)) return segment
  return 'dashboard'
})

function selectTab(key) {
  const tab = topTabs.find((item) => item.key === key)
  router.push(tab?.path || '/dashboard')
}

function logout() {
  auth.logout()
  router.push('/auth/login')
}
</script>

<template>
  <header class="top-nav">
    <button class="brand" @click="router.push('/home/workbench')">
      <span class="brand-mark">W</span>
      <strong>海外中台</strong>
    </button>

    <nav class="top-tabs">
      <button
        v-for="tab in topTabs"
        :key="tab.key"
        :class="{ active: activeTop === tab.key }"
        @click="selectTab(tab.key)"
      >
        {{ tab.label }}
      </button>
    </nav>

    <div class="top-actions">
      <button class="icon-button" title="下载">
        <Download :size="15" />
      </button>
      <button class="icon-button" title="帮助">
        <HelpCircle :size="15" />
      </button>
      <button class="icon-button" title="字体">
        <Type :size="15" />
      </button>
      <span class="divider"></span>
      <el-dropdown trigger="click">
        <button class="user-button">
          <img :src="auth.user?.avatar" alt="" />
          <span>{{ auth.user?.name || '空生' }}</span>
          <ChevronDown :size="13" />
        </button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item>个人中心</el-dropdown-item>
            <el-dropdown-item>偏好设置</el-dropdown-item>
            <el-dropdown-item divided @click="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </header>
</template>

<style scoped>
.top-nav {
  height: 56px;
  background: #172a50;
  color: #fff;
  display: flex;
  align-items: center;
  padding: 0 20px;
}

.brand {
  width: 240px;
  border: 0;
  background: transparent;
  color: #fff;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0;
  cursor: pointer;
}

.brand-mark {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3ec8ff, #2f65df);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 12px;
}

.top-tabs {
  display: flex;
  height: 100%;
}

.top-tabs button {
  min-width: 68px;
  padding: 0 18px;
  color: #d7e2f7;
  background: transparent;
  border: 0;
  border-bottom: 2px solid transparent;
  cursor: pointer;
}

.top-tabs button.active {
  color: #fff;
  border-bottom-color: #2d8cff;
}

.top-actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-button,
.user-button {
  height: 34px;
  border: 0;
  background: transparent;
  color: #d7e2f7;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
}

.icon-button:hover,
.user-button:hover {
  color: #fff;
}

.divider {
  width: 1px;
  height: 16px;
  background: rgba(255, 255, 255, 0.35);
}

.user-button img {
  width: 28px;
  height: 28px;
  border-radius: 50%;
}
</style>
