<template>
  <div class="min-h-screen bg-[#0B1221] flex items-center justify-center p-4">
    <div class="w-full max-w-md bg-[#111A2E] border border-white/10 rounded-2xl p-8 shadow-2xl">
      <div class="text-center mb-8">
        <div class="w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-[#6E1D33] to-[#C8A96A] flex items-center justify-center text-sm font-semibold tracking-widest mb-4">
          IN
        </div>
        <h1 class="font-display text-3xl tracking-[0.22em] text-[#F5F0E8]">INNER</h1>
        <p class="text-sm text-[#B8B0A4] mt-2">Comienza tu proceso personal. Tus registros son privados.</p>
      </div>

      <form @submit.prevent="submit" class="space-y-4">
        <div>
          <label class="block text-xs uppercase tracking-wider text-[#B8B0A4] mb-1.5">Nombre</label>
          <input
            v-model="form.name"
            type="text"
            required
            placeholder="Tu nombre"
            class="w-full px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-[#F5F0E8] placeholder-[#B8B0A4]/50 focus:outline-none focus:border-[#C8A96A]"
          />
        </div>
        <div>
          <label class="block text-xs uppercase tracking-wider text-[#B8B0A4] mb-1.5">Correo electrónico</label>
          <input
            v-model="form.email"
            type="email"
            required
            placeholder="tu@correo.com"
            class="w-full px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-[#F5F0E8] placeholder-[#B8B0A4]/50 focus:outline-none focus:border-[#C8A96A]"
          />
        </div>
        <div>
          <label class="block text-xs uppercase tracking-wider text-[#B8B0A4] mb-1.5">Contraseña</label>
          <input
            v-model="form.password"
            type="password"
            required
            minlength="8"
            placeholder="Mínimo 8 caracteres"
            class="w-full px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-[#F5F0E8] placeholder-[#B8B0A4]/50 focus:outline-none focus:border-[#C8A96A]"
          />
        </div>
        <div>
          <label class="block text-xs uppercase tracking-wider text-[#B8B0A4] mb-1.5">Confirmar contraseña</label>
          <input
            v-model="form.password_confirmation"
            type="password"
            required
            minlength="8"
            placeholder="Repite tu contraseña"
            class="w-full px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-[#F5F0E8] placeholder-[#B8B0A4]/50 focus:outline-none focus:border-[#C8A96A]"
          />
        </div>

        <p v-if="error" class="text-sm text-rose-300 bg-rose-950/50 border border-rose-500/30 rounded-xl px-3.5 py-2">
          {{ error }}
        </p>

        <button
          type="submit"
          :disabled="auth.loading"
          class="w-full py-2.5 rounded-xl bg-[#6E1D33] hover:bg-[#8C2743] text-[#F5F0E8] font-medium transition-colors disabled:opacity-50"
        >
          {{ auth.loading ? 'Creando cuenta...' : 'Comenzar mi proceso' }}
        </button>
      </form>

      <p class="text-center text-sm text-[#B8B0A4] mt-6">
        ¿Ya tienes cuenta?
        <router-link to="/login" class="text-[#C8A96A] hover:underline">Iniciar sesión</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()
const error = ref('')
const form = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
})

async function submit() {
  error.value = ''
  try {
    await auth.register(form)
    router.push({ name: 'dashboard' })
  } catch (e) {
    error.value = e.response?.data?.message || 'No se pudo crear la cuenta.'
  }
}
</script>
