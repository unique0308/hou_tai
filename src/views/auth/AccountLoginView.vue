<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { Lock, UserRound, Eye } from 'lucide-vue-next'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const auth = useAuthStore()
const form = reactive({
  account: '',
  password: '',
})

function submit() {
  auth.login(form.account || 'demo.operator')
  router.push('/dashboard')
}
</script>

<template>
  <main class="auth-page">
    <section class="login-card">
      <div class="logo-badge">W</div>
      <h1>Wonder Game</h1>
      <el-form class="account-form" @submit.prevent="submit">
        <el-input v-model="form.account" placeholder="请输入" size="large">
          <template #prefix><UserRound :size="15" /></template>
        </el-input>
        <el-input v-model="form.password" placeholder="请输入" type="password" show-password size="large">
          <template #prefix><Lock :size="15" /></template>
          <template #suffix><Eye :size="15" /></template>
        </el-input>
        <el-button type="primary" class="submit-btn" @click="submit">立即登录</el-button>
        <el-button class="feishu-btn" @click="submit">飞书授权登录</el-button>
      </el-form>
    </section>
  </main>
</template>

<style scoped>
.auth-page {
  min-height: 100vh;
  background: #f3f6fb;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-card {
  width: 348px;
  background: #fff;
  border: 1px solid #e5eaf2;
  box-shadow: 0 16px 36px rgba(23, 42, 80, 0.08);
  padding: 40px 42px 34px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.logo-badge {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: linear-gradient(135deg, #36c2ff, #245ad9);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 18px;
  margin-bottom: 12px;
}

h1 {
  margin: 0 0 26px;
  font-size: 22px;
  color: #172a50;
  letter-spacing: 0;
}

.account-form {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.submit-btn,
.feishu-btn {
  width: 100%;
  height: 34px;
  border-radius: 2px;
}

.submit-btn {
  margin-top: 2px;
}

.feishu-btn {
  margin-left: 0;
}
</style>
