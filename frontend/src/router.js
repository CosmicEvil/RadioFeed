import { createRouter, createWebHistory } from 'vue-router'
import SubmitPage from './pages/SubmitPage.vue'
import DashboardPage from './pages/DashboardPage.vue'

const routes = [
  { path: '/', name: 'submit', component: SubmitPage },
  { path: '/dashboard', name: 'dashboard', component: DashboardPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
