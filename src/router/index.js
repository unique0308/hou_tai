import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import AdminLayout from '../layouts/AdminLayout.vue'
import LoginView from '../views/auth/LoginView.vue'
import AccountLoginView from '../views/auth/AccountLoginView.vue'
import DashboardView from '../views/dashboard/DashboardView.vue'
import ModuleView from '../views/dashboard/ModuleView.vue'
import ProductAdminView from '../views/dashboard/ProductAdminView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/dashboard' },
    { path: '/auth/login', component: LoginView, meta: { public: true } },
    { path: '/auth/account', component: AccountLoginView, meta: { public: true } },
    {
      path: '/',
      component: AdminLayout,
      children: [
        { path: 'dashboard', name: 'dashboard', component: DashboardView },
        { path: 'dashboard/:id', name: 'dashboard-item', component: DashboardView },
        { path: 'home/:id', name: 'home', component: ModuleView },
        { path: 'product/:id', name: 'product', component: ProductAdminView },
        { path: 'tool/:id', name: 'tool', component: ModuleView },
        { path: 'manage/:id', name: 'manage', component: ModuleView },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/dashboard' },
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (!to.meta.public && !auth.isLoggedIn) return '/auth/login'
  if (to.meta.public && auth.isLoggedIn) return '/dashboard'
  return true
})

export default router
