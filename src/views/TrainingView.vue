<template>
  <div class="space-y-8">
    <div>
      <p class="text-xs uppercase tracking-[0.2em] text-[#C8A96A]">Herramientas de crecimiento</p>
      <h2 class="font-display text-3xl text-[#F5F0E8] mt-1">Programas de entrenamiento</h2>
      <p class="text-sm text-[#B8B0A4] mt-1">
        Avanza a tu ritmo. Puedes pausar y reanudar cualquier programa sin perder tu progreso.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
      <article v-for="p in programs" :key="p.id" class="p-6 rounded-2xl bg-[#111A2E] border border-white/5 flex flex-col justify-between space-y-4">
        <div class="space-y-2">
          <div class="flex items-center justify-between gap-2">
            <h3 class="font-display text-2xl text-[#F5F0E8]">{{ p.title }}</h3>
            <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-[#0B1221] border border-white/10 text-[#C8A96A]">
              {{ p.duration_weeks }} sem
            </span>
          </div>
          <p class="text-xs text-[#B8B0A4] leading-relaxed">{{ p.description }}</p>

          <div class="pt-3 space-y-3">
            <div v-for="ex in p.exercises" :key="ex.id" class="p-3.5 rounded-xl bg-[#0B1221] border border-white/5 space-y-2">
              <div class="flex items-center justify-between">
                <p class="text-sm font-medium text-[#F5F0E8]">{{ ex.title }}</p>
                <span v-if="ex.completed" class="text-[11px] text-emerald-300">Completado</span>
              </div>
              <p class="text-xs text-[#B8B0A4]">{{ ex.prompt }}</p>
              <div v-if="!ex.completed" class="flex gap-2 pt-1">
                <input
                  v-model="responses[ex.id]"
                  placeholder="Tu reflexión breve..."
                  class="flex-1 px-3 py-1.5 rounded-lg bg-[#111A2E] border border-white/10 text-xs text-[#F5F0E8]"
                />
                <button
                  @click="complete(ex.id)"
                  class="px-3 py-1.5 rounded-lg bg-[#C8A96A] text-[#0A0E17] text-xs font-medium"
                >
                  Guardar
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between pt-2 border-t border-white/5">
          <span class="text-xs text-[#B8B0A4]">
            Estado: <strong class="text-[#F5F0E8]">{{ statusLabel(p.plan_status) }}</strong>
          </span>
          <button
            @click="toggle(p)"
            class="px-3.5 py-1.5 rounded-lg text-xs border border-[#C8A96A]/40 text-[#C8A96A] hover:bg-[#C8A96A]/10"
          >
            {{ p.plan_status === 'active' ? 'Pausar' : 'Activar programa' }}
          </button>
        </div>
      </article>
    </div>

    <!-- Risk Contexts & Alcohol (Module 11) -->
    <section class="p-6 rounded-2xl bg-[#111A2E] border border-white/5 space-y-4">
      <h3 class="font-display text-2xl text-[#F5F0E8]">Alcohol y contextos de riesgo</h3>
      <p class="text-xs text-[#B8B0A4]">
        Registra voluntariamente situaciones donde el alcohol u otros contextos aumentan el riesgo de reacciones impulsivas.
      </p>
      <form @submit.prevent="saveRisk" class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input v-model="riskForm.context" required placeholder="Contexto (Ej. Reunión social, estrés laboral)" class="px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        <input v-model="riskForm.preventive_strategy" placeholder="Estrategia preventiva (Ej. No discutir si consumí alcohol)" class="px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        <label class="flex items-center gap-2 text-sm text-[#B8B0A4]">
          <input v-model="riskForm.alcohol_involved" type="checkbox" class="accent-[#C8A96A]" />
          Hubo consumo de alcohol involucrado
        </label>
        <div class="flex justify-end">
          <button class="px-5 py-2 rounded-xl bg-[#6E1D33] hover:bg-[#8C2743] text-sm font-medium">Registrar contexto</button>
        </div>
      </form>
      <p v-if="supportNotice" class="p-3.5 rounded-xl bg-amber-950/40 border border-amber-500/30 text-xs text-amber-200">
        {{ supportNotice }}
      </p>
    </section>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import api from '../api/client'

const programs = ref([])
const responses = reactive({})
const riskForm = reactive({ context: '', preventive_strategy: '', alcohol_involved: false })
const supportNotice = ref('')

function statusLabel(s) {
  return { not_started: 'Sin iniciar', active: 'Activo', paused: 'En pausa', completed: 'Completado' }[s] || s
}

async function load() {
  const { data } = await api.get('/programs')
  programs.value = data.programs
}

async function toggle(p) {
  const next = p.plan_status === 'active' ? 'paused' : 'active'
  await api.post(`/programs/${p.id}/status`, { status: next })
  await load()
}

async function complete(exerciseId) {
  if (!responses[exerciseId]?.trim()) return
  await api.post(`/exercises/${exerciseId}/complete`, { response_text: responses[exerciseId] })
  responses[exerciseId] = ''
  await load()
}

async function saveRisk() {
  const { data } = await api.post('/emotions/risk-contexts', riskForm)
  supportNotice.value = data.support_notice || 'Contexto de riesgo registrado.'
  Object.assign(riskForm, { context: '', preventive_strategy: '', alcohol_involved: false })
}

onMounted(load)
</script>
