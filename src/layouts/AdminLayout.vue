<script setup>
import TopNav from '../components/TopNav.vue'
import SidebarMenu from '../components/SidebarMenu.vue'
</script>

<template>
  <div class="admin-shell">
    <TopNav />
    <div class="admin-body">
      <SidebarMenu />
      <main class="admin-main">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped>
.admin-shell {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f4f6f8;
  overflow: hidden;
}

.admin-body {
  flex: 1;
  display: flex;
  min-height: 0;
}

.admin-main {
  flex: 1;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background: #f4f6f8;
}
</style>
