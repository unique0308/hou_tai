<script setup>
import { useRouter } from 'vue-router'
import { MessageCircle } from 'lucide-vue-next'

const router = useRouter()
</script>

<template>
  <main class="auth-page">
    <section class="login-card">
      <div class="logo-badge">W</div>
      <h1>Wonder Game</h1>
      <el-button class="primary-login" type="primary" @click="router.push('/auth/account')">
        <MessageCircle :size="15" />
        飞书授权登录
      </el-button>
      <button class="account-link" @click="router.push('/auth/account')">账密登录</button>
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
  min-height: 284px;
  background: #fff;
  border: 1px solid #e5eaf2;
  box-shadow: 0 16px 36px rgba(23, 42, 80, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 42px 42px 34px;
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
  margin: 0 0 28px;
  font-size: 22px;
  color: #172a50;
  letter-spacing: 0;
}

.primary-login {
  width: 100%;
  height: 34px;
  border-radius: 2px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.account-link {
  margin-top: 18px;
  border: 0;
  background: transparent;
  color: #3277dc;
  cursor: pointer;
}
</style>
