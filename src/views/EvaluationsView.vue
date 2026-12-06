<template>
  <div class="space-y-8">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <p class="text-xs uppercase tracking-[0.2em] text-[#C8A96A]">Tu balance semanal</p>
        <h2 class="font-display text-3xl text-[#F5F0E8] mt-1">Evaluación semanal</h2>
        <p class="text-sm text-[#B8B0A4] mt-1">
          Revisa con honestidad cómo avanzó tu semana. Tus respuestas individuales son privadas.
        </p>
      </div>
      <div class="px-4 py-2 rounded-2xl bg-[#111A2E] border border-[#C8A96A]/30 text-sm">
        Promedio actual: <strong class="text-[#DFC388]">{{ currentAvg }} / 10</strong>
      </div>
    </div>

    <form @submit.prevent="submitReview" class="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#111A2E] to-[#0E1628] border border-[#C8A96A]/25 space-y-6 shadow-xl">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div v-for="q in questions" :key="q.key" class="p-4 rounded-2xl bg-[#0B1221] border border-white/5 space-y-3">
          <div class="flex justify-between items-center text-sm">
            <span class="text-[#F5F0E8]">{{ q.label }}</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold" :class="scoreBadgeClass(form[q.key])">
              {{ form[q.key] }}/10
            </span>
          </div>
          <input v-model.number="form[q.key]" type="range" min="1" max="10" class="w-full accent-[#C8A96A]" />
        </div>
      </div>

      <div>
        <label class="block text-xs text-[#B8B0A4] mb-1.5">¿Qué aprendizaje o avance quieres celebrar esta semana?</label>
        <textarea v-model="form.notes" rows="2" placeholder="Ej. Esta semana logré pausar antes de responder en dos momentos difíciles..." class="w-full px-4 py-3 rounded-2xl bg-[#0B1221] border border-white/10 text-sm"></textarea>
      </div>

      <div class="flex justify-end">
        <button class="px-6 py-2.5 rounded-xl bg-[#6E1D33] hover:bg-[#8C2743] text-sm font-medium">
          Guardar evaluación semanal ✨
        </button>
      </div>
    </form>

    <div v-if="reviews.length" class="space-y-3">
      <h3 class="font-display text-2xl text-[#F5F0E8]">Historial de evaluaciones</h3>
      <div v-for="r in reviews" :key="r.id" class="p-4 rounded-2xl bg-[#111A2E] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <p class="text-sm font-medium text-[#F5F0E8]">Semana del {{ r.week_start }}</p>
          <p v-if="r.notes" class="text-xs text-[#B8B0A4] mt-0.5">{{ r.notes }}</p>
        </div>
        <span class="text-sm text-[#C8A96A] font-medium">
          Promedio: {{ avgScore(r) }} / 10
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import api from '../api/client'
import { innerToast } from '../utils/alert'

const reviews = ref([])

const questions = [
  { key: 'listened_better', label: '¿Escuché mejor?' },
  { key: 'controlled_impulses', label: '¿Controlé mis impulsos?' },
  { key: 'respected_limits', label: '¿Respeté los límites?' },
  { key: 'recognized_errors', label: '¿Reconocí mis errores?' },
  { key: 'kept_commitments', label: '¿Cumplí mis compromisos?' },
  { key: 'identified_triggers', label: '¿Identifiqué mis detonantes?' },
  { key: 'maintained_autonomy', label: '¿Mantuve mi autonomía?' },
]

const form = reactive({
  listened_better: 6,
  controlled_impulses: 6,
  respected_limits: 7,
  recognized_errors: 7,
  kept_commitments: 6,
  identified_triggers: 6,
  maintained_autonomy: 7,
  notes: '',
})

const currentAvg = computed(() => avgScore(form))

function scoreBadgeClass(val) {
  if (val >= 8) return 'bg-emerald-950/70 text-emerald-300'
  if (val >= 5) return 'bg-amber-950/70 text-amber-300'
  return 'bg-rose-950/70 text-rose-300'
}

function avgScore(r) {
  const vals = questions.map((q) => Number(r[q.key] || 0))
  return (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1)
}

async function load() {
  const { data } = await api.get('/reviews/weekly')
  reviews.value = data.reviews
}

async function submitReview() {
  await api.post('/reviews/weekly', form)
  form.notes = ''
  innerToast('Evaluación semanal guardada ✨')
  await load()
}

onMounted(load)
</script>
