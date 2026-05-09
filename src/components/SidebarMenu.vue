<script setup>
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  AppWindow,
  Boxes,
  ChartNoAxesCombined,
  Braces,
  ChevronDown,
  ChevronUp,
  Code2,
  FileJson,
  FileText,
  FolderOpen,
  Gamepad2,
  Grid2X2,
  Laptop,
  ListCollapse,
  Plus,
  Search,
  ServerCog,
  Star,
  UserCog,
} from 'lucide-vue-next'
import { getMenuGroups } from '../mock/menus'

const route = useRoute()
const router = useRouter()
const keyword = ref('')
const activeId = computed(() => route.params.id || 'app-new-user')
const activeSection = computed(() => {
  const segment = route.path.split('/')[1]
  if (['home', 'product', 'tool', 'manage'].includes(segment)) return segment
  return 'dashboard'
})
const currentGroups = computed(() => getMenuGroups(activeSection.value))
const isProduct = computed(() => activeSection.value === 'product')
const collapsedGroups = reactive({})

const filteredGroups = computed(() => {
  const text = keyword.value.trim().toLowerCase()
  if (!text) return currentGroups.value
  return currentGroups.value
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => item.title.toLowerCase().includes(text)),
    }))
    .filter((group) => group.items.length)
})

function openItem(id) {
  if (activeSection.value === 'dashboard') {
    if (id === 'app-new-user') router.push('/dashboard')
    else router.push(`/dashboard/${id}`)
    return
  }
  router.push(`/${activeSection.value}/${id}`)
}

function groupKey(title) {
  return `${activeSection.value}:${title}`
}

function isCollapsed(title) {
  return Boolean(collapsedGroups[groupKey(title)])
}

function toggleGroup(title) {
  const key = groupKey(title)
  collapsedGroups[key] = !collapsedGroups[key]
}

const iconMap = {
  'app-list': AppWindow,
  'mini-game': Gamepad2,
  'product-group': Boxes,
  'product-type': Star,
  'json-file': FileJson,
  'platform-config': Grid2X2,
  'sdk-config': Code2,
  'developer-account': UserCog,
  'tiktok-account': FileText,
}
</script>

<template>
  <aside class="sidebar" :class="{ 'product-sidebar': isProduct }">
    <div v-if="!isProduct" class="sidebar-search">
      <el-input v-model="keyword" placeholder="请输入" size="small" clearable>
        <template #prefix><Search :size="13" /></template>
      </el-input>
      <el-button :icon="Plus" size="small" />
    </div>

    <div class="menu-scroll">
      <section v-for="group in filteredGroups" :key="group.title" class="menu-group">
        <button class="group-title" @click="toggleGroup(group.title)">
          <component
            :is="isProduct ? (group.title === '产品管理' ? ServerCog : group.title === '平台管理' ? Laptop : group.title === '广告投放' ? ChartNoAxesCombined : Boxes) : FolderOpen"
            :size="13"
          />
          <span>{{ group.title }}</span>
          <component :is="isCollapsed(group.title) ? ChevronDown : ChevronUp" :size="12" class="group-arrow" />
        </button>
        <div v-show="!isCollapsed(group.title)" class="group-items">
          <button
            v-for="item in group.items"
            :key="item.id"
            :class="['menu-item', { active: activeId === item.id || (!route.params.id && item.id === 'app-new-user') }]"
            @click="openItem(item.id)"
          >
            <component :is="isProduct ? iconMap[item.id] || FileText : FileText" :size="13" />
            <span>{{ item.title }}</span>
          </button>
        </div>
      </section>
    </div>
    <button v-if="isProduct" class="collapse-btn" title="收起侧边栏">
      <ListCollapse :size="15" />
    </button>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 240px;
  background: #fff;
  border-right: 1px solid #e6eaf0;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.sidebar-search {
  height: 58px;
  padding: 10px 12px;
  border-bottom: 1px solid #eef1f5;
  display: flex;
  gap: 5px;
}

.sidebar-search :deep(.el-input__wrapper) {
  height: 36px;
  box-shadow: 0 0 0 1px #e2e7ef inset;
}

.menu-scroll {
  flex: 1;
  overflow: auto;
  padding: 8px 0 16px;
}

.menu-group + .menu-group {
  margin-top: 10px;
}

.group-title {
  width: 100%;
  border: 0;
  background: transparent;
  color: #111827;
  font-weight: 700;
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 18px;
  font-size: 14px;
  gap: 8px;
  cursor: pointer;
  text-align: left;
}

.group-arrow {
  margin-left: auto;
  color: #0f172a;
  fill: none;
}

.group-title svg {
  color: #e3a300;
  fill: #e3a300;
}

.group-items {
  display: flex;
  flex-direction: column;
}

.menu-item {
  width: 100%;
  height: 44px;
  border: 0;
  background: transparent;
  color: #263445;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 36px;
  text-align: left;
  cursor: pointer;
  font-size: 14px;
}

.menu-item:hover {
  background: #eef6ff;
}

.menu-item.active {
  background: #e4f1ff;
  color: #0b63ff;
  font-weight: 700;
}

.menu-item svg {
  color: #4caf50;
  fill: rgba(76, 175, 80, 0.15);
  flex: 0 0 auto;
}

.menu-item span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.collapse-btn {
  height: 28px;
  border: 0;
  border-top: 1px solid #eef1f5;
  background: #fff;
  color: #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
</style>
