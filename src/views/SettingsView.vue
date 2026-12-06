<template>
  <div class="space-y-8 max-w-2xl">
    <div>
      <p class="text-xs uppercase tracking-[0.2em] text-[#C8A96A]">Cuenta y privacidad</p>
      <h2 class="font-display text-3xl text-[#F5F0E8] mt-1">Configuración y privacidad</h2>
      <p class="text-sm text-[#B8B0A4] mt-1">
        Tus registros privados nunca se comparten automáticamente. Tienes control total sobre tus datos.
      </p>
    </div>

    <form @submit.prevent="saveProfile" class="p-6 rounded-2xl bg-[#111A2E] border border-white/5 space-y-4">
      <div>
        <label class="block text-xs text-[#B8B0A4] mb-1">Nombre</label>
        <input v-model="form.name" required class="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
      </div>
      <label class="flex items-center gap-2 text-sm text-[#B8B0A4]">
        <input v-model="form.notifications_enabled" type="checkbox" class="accent-[#C8A96A]" />
        Recordatorios suaves para evaluaciones semanales y compromisos
      </label>
      <div class="flex items-center justify-between pt-2">
        <p v-if="msg" class="text-sm text-emerald-300">{{ msg }}</p>
        <button class="ml-auto px-5 py-2 rounded-xl bg-[#6E1D33] hover:bg-[#8C2743] text-sm font-medium">
          Guardar cambios
        </button>
      </div>
    </form>

    <section class="p-6 rounded-2xl bg-[#111A2E] border border-white/5 space-y-4">
      <h3 class="font-display text-2xl text-[#F5F0E8]">Tus datos</h3>
      <div class="flex flex-wrap gap-3">
        <button @click="exportData" class="px-4 py-2 rounded-xl border border-[#C8A96A]/40 text-sm text-[#C8A96A] hover:bg-[#C8A96A]/10">
          Exportar mis registros (JSON)
        </button>
        <button @click="deleteAccount" class="px-4 py-2 rounded-xl border border-rose-500/40 text-sm text-rose-300 hover:bg-rose-950/50">
          Eliminar mi cuenta
        </button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import api from '../api/client'
import { innerSwal } from '../utils/alert'

const auth = useAuthStore()
const router = useRouter()
const msg = ref('')
const form = reactive({ name: '', notifications_enabled: true })

onMounted(async () => {
  const { data } = await api.get('/auth/me')
  form.name = data.user.name
  form.notifications_enabled = Boolean(data.preferences?.notifications_enabled ?? true)
})

async function saveProfile() {
  msg.value = ''
  const { data } = await api.put('/auth/profile', form)
  auth.user = data.user
  localStorage.setItem('inner_user', JSON.stringify(data.user))
  msg.value = 'Preferencias actualizadas.'
}

async function exportData() {
  const { data } = await api.get('/auth/export')
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'inner-mis-datos.json'
  a.click()
  URL.revokeObjectURL(url)
}

async function deleteAccount() {
  const result = await innerSwal.fire({
    title: '¿Eliminar tu cuenta?',
    text: 'Se eliminarán permanentemente tu cuenta y todos tus registros privados. Esta acción no se puede deshacer.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, eliminar cuenta',
    cancelButtonText: 'Cancelar',
    reverseButtons: true,
  })
  if (!result.isConfirmed) return
  await api.delete('/auth/account')
  await auth.logout()
  router.push({ name: 'login' })
}
</script>
