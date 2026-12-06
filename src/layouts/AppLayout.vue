<template>
  <div class="min-h-screen bg-[#0B1221] text-[#F5F0E8] flex flex-col lg:flex-row">
    <!-- Mobile Header -->
    <header class="lg:hidden flex items-center justify-between px-4 py-3 bg-[#0A0E17] border-b border-white/10">
      <router-link to="/" class="flex items-center gap-2.5">
        <span class="w-8 h-8 rounded-full bg-gradient-to-br from-[#6E1D33] to-[#C8A96A] flex items-center justify-center text-xs font-semibold tracking-widest">IN</span>
        <span class="font-display text-2xl tracking-[0.2em] text-[#F5F0E8]">INNER</span>
      </router-link>
      <button @click="mobileOpen = !mobileOpen" class="p-2 rounded-lg text-[#B8B0A4] hover:text-[#F5F0E8] hover:bg-white/5">
        <Menu v-if="!mobileOpen" class="w-6 h-6" />
        <X v-else class="w-6 h-6" />
      </button>
    </header>

    <!-- Sidebar -->
    <aside
      :class="[
        'fixed inset-y-0 left-0 z-40 w-64 bg-[#0A0E17] border-r border-white/10 flex flex-col transition-transform duration-200 lg:static lg:translate-x-0',
        mobileOpen ? 'translate-x-0' : '-translate-x-full',
      ]"
    >
      <div class="p-6 border-b border-white/5 hidden lg:flex items-center gap-3">
        <span class="w-9 h-9 rounded-full bg-gradient-to-br from-[#6E1D33] to-[#C8A96A] flex items-center justify-center text-xs font-semibold tracking-widest shadow-lg shadow-[#6E1D33]/20">
          IN
        </span>
        <div>
          <h1 class="font-display text-2xl tracking-[0.22em] text-[#F5F0E8] leading-none">INNER</h1>
          <p class="text-[11px] text-[#B8B0A4] mt-1 tracking-wide">Espacio de crecimiento</p>
        </div>
      </div>

      <nav class="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          @click="mobileOpen = false"
          class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-colors"
          :class="
            isActive(item.to)
              ? 'bg-[#6E1D33]/35 text-[#F5F0E8] border border-[#C8A96A]/30'
              : 'text-[#B8B0A4] hover:text-[#F5F0E8] hover:bg-white/5'
          "
        >
          <component :is="item.icon" class="w-4 h-4 shrink-0" :class="isActive(item.to) ? 'text-[#C8A96A]' : ''" />
          <span>{{ item.label }}</span>
        </router-link>
      </nav>

      <div class="p-4 border-t border-white/5">
        <div class="flex items-center justify-between gap-2 px-2 py-2 rounded-xl bg-white/[0.02]">
          <div class="min-w-0">
            <p class="text-sm font-medium text-[#F5F0E8] truncate">{{ auth.user?.name || 'Usuario' }}</p>
            <p class="text-xs text-[#B8B0A4] truncate">{{ auth.user?.email }}</p>
          </div>
          <button
            @click="handleLogout"
            title="Cerrar sesión"
            class="p-2 rounded-lg text-[#B8B0A4] hover:text-[#F5F0E8] hover:bg-white/5 transition-colors"
          >
            <LogOut class="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>

    <!-- Backdrop for mobile -->
    <div v-if="mobileOpen" @click="mobileOpen = false" class="fixed inset-0 bg-black/60 z-30 lg:hidden"></div>

    <!-- Main Content -->
    <main class="flex-1 min-w-0 overflow-y-auto">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import {
  Home,
  Compass,
  Flame,
  HeartPulse,
  MessageSquareHeart,
  CheckCircle2,
  BookOpen,
  ClipboardCheck,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const mobileOpen = ref(false)

const navItems = [
  { to: '/', label: 'Inicio', icon: Home },
  { to: '/proceso', label: 'Mi proceso', icon: Compass },
  { to: '/conflictos', label: 'Conflictos', icon: Flame },
  { to: '/emociones', label: 'Emociones', icon: HeartPulse },
  { to: '/comunicacion', label: 'Comunicación', icon: MessageSquareHeart },
  { to: '/compromisos', label: 'Compromisos', icon: CheckCircle2 },
  { to: '/entrenamiento', label: 'Entrenamiento', icon: BookOpen },
  { to: '/evaluaciones', label: 'Evaluaciones', icon: ClipboardCheck },
  { to: '/mi-relacion', label: 'Mi relación', icon: Users },
  { to: '/configuracion', label: 'Configuración', icon: Settings },
]

function isActive(path) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

async function handleLogout() {
  await auth.logout()
  router.push({ name: 'login' })
}
</script>
