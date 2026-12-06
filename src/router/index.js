import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import AppLayout from '../layouts/AppLayout.vue'
import DashboardView from '../views/DashboardView.vue'
import ProcessView from '../views/ProcessView.vue'
import ConflictsView from '../views/ConflictsView.vue'
import EmotionsView from '../views/EmotionsView.vue'
import CommunicationView from '../views/CommunicationView.vue'
import CommitmentsView from '../views/CommitmentsView.vue'
import TrainingView from '../views/TrainingView.vue'
import EvaluationsView from '../views/EvaluationsView.vue'
import SharedSpaceView from '../views/SharedSpaceView.vue'
import SettingsView from '../views/SettingsView.vue'

const routes = [
  { path: '/login', name: 'login', component: LoginView, meta: { guest: true } },
  { path: '/register', name: 'register', component: RegisterView, meta: { guest: true } },
  {
    path: '/',
    component: AppLayout,
    meta: { requiresAuth: true },
    children: [
      { path: '', name: 'dashboard', component: DashboardView },
      { path: 'proceso', name: 'process', component: ProcessView },
      { path: 'conflictos', name: 'conflicts', component: ConflictsView },
      { path: 'emociones', name: 'emotions', component: EmotionsView },
      { path: 'comunicacion', name: 'communication', component: CommunicationView },
      { path: 'compromisos', name: 'commitments', component: CommitmentsView },
      { path: 'entrenamiento', name: 'training', component: TrainingView },
      { path: 'evaluaciones', name: 'evaluations', component: EvaluationsView },
      { path: 'mi-relacion', name: 'shared', component: SharedSpaceView },
      { path: 'configuracion', name: 'settings', component: SettingsView },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'login' }
  }
  if (to.meta.guest && auth.isAuthenticated) {
    return { name: 'dashboard' }
  }
})

export default router
