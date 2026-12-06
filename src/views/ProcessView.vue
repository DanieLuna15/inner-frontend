<template>
  <div class="space-y-8">
    <div>
      <p class="text-xs uppercase tracking-[0.2em] text-[#C8A96A]">Tu punto de partida</p>
      <h2 class="font-display text-3xl text-[#F5F0E8] mt-1">Mi proceso personal</h2>
      <p class="text-sm text-[#B8B0A4] mt-1">
        Evalúa tu punto de partida en privado y define objetivos concretos de crecimiento.
      </p>
    </div>

    <!-- Personal Goals -->
    <section class="p-6 rounded-2xl bg-[#111A2E] border border-white/5 space-y-4">
      <h3 class="font-display text-2xl text-[#F5F0E8]">Objetivos personales</h3>
      <form @submit.prevent="addGoal" class="flex flex-col sm:flex-row gap-3">
        <input
          v-model="goalForm.title"
          required
          placeholder="Ej. Escuchar sin interrumpir cuando haya un desacuerdo"
          class="flex-1 px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C8A96A]"
        />
        <button class="px-5 py-2.5 rounded-xl bg-[#6E1D33] hover:bg-[#8C2743] text-sm font-medium">
          Agregar objetivo
        </button>
      </form>

      <div v-if="goals.length" class="space-y-2.5 pt-2">
        <div
          v-for="g in goals"
          :key="g.id"
          class="p-4 rounded-xl bg-[#0B1221] border border-white/5 flex items-center justify-between gap-3"
        >
          <div>
            <p class="text-sm text-[#F5F0E8]" :class="g.status === 'achieved' ? 'line-through text-[#B8B0A4]' : ''">
              {{ g.title }}
            </p>
            <p class="text-xs text-[#B8B0A4] mt-0.5 capitalize">Estado: {{ g.status === 'achieved' ? 'Logrado' : 'Activo' }}</p>
          </div>
          <button
            @click="toggleGoal(g)"
            class="px-3 py-1.5 rounded-lg text-xs border border-[#C8A96A]/30 text-[#C8A96A] hover:bg-[#C8A96A]/10"
          >
            {{ g.status === 'achieved' ? 'Reactivar' : 'Marcar logrado' }}
          </button>
        </div>
      </div>
    </section>

    <!-- Initial Assessment -->
    <section class="p-6 rounded-2xl bg-[#111A2E] border border-white/5 space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 class="font-display text-2xl text-[#F5F0E8]">Evaluación inicial (12 dimensiones)</h3>
          <p class="text-xs text-[#B8B0A4] mt-1">Tus respuestas son estrictamente privadas y sirven como línea base.</p>
        </div>
        <span v-if="latest?.baseline_score" class="px-3.5 py-1.5 rounded-full bg-[#0B1221] border border-[#C8A96A]/30 text-xs text-[#C8A96A]">
          Línea base actual: {{ latest.baseline_score }} / 10
        </span>
      </div>

      <form @submit.prevent="saveAssessment" class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            v-for="dim in dimensions"
            :key="dim.id"
            class="p-4 rounded-xl bg-[#0B1221] border border-white/5 space-y-2"
          >
            <div class="flex items-center justify-between">
              <label class="text-sm font-medium text-[#F5F0E8]">{{ dim.name }}</label>
              <span class="text-sm font-semibold text-[#C8A96A]">{{ scores[dim.id] }} / 10</span>
            </div>
            <p class="text-xs text-[#B8B0A4]">{{ dim.description }}</p>
            <input
              v-model.number="scores[dim.id]"
              type="range"
              min="1"
              max="10"
              class="w-full accent-[#C8A96A]"
            />
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div>
            <label class="block text-xs text-[#B8B0A4] mb-1.5">¿Qué comportamiento quiero cambiar?</label>
            <textarea v-model="reflection.behavior_to_change" rows="2" class="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C8A96A]"></textarea>
          </div>
          <div>
            <label class="block text-xs text-[#B8B0A4] mb-1.5">¿Qué situaciones suelen provocarlo?</label>
            <textarea v-model="reflection.triggers_description" rows="2" class="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C8A96A]"></textarea>
          </div>
          <div>
            <label class="block text-xs text-[#B8B0A4] mb-1.5">¿Cómo afecta mi comportamiento a la relación?</label>
            <textarea v-model="reflection.relationship_impact" rows="2" class="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C8A96A]"></textarea>
          </div>
          <div>
            <label class="block text-xs text-[#B8B0A4] mb-1.5">¿Qué cambios concretos quiero conseguir?</label>
            <textarea v-model="reflection.desired_changes" rows="2" class="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C8A96A]"></textarea>
          </div>
        </div>

        <div class="flex items-center justify-between gap-4">
          <p v-if="savedMsg" class="text-sm text-emerald-300">{{ savedMsg }}</p>
          <button class="ml-auto px-6 py-2.5 rounded-xl bg-[#6E1D33] hover:bg-[#8C2743] text-sm font-medium">
            Guardar línea base
          </button>
        </div>
      </form>
    </section>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import api from '../api/client'
import { innerToast } from '../utils/alert'

const dimensions = ref([])
const latest = ref(null)
const scores = reactive({})
const reflection = reactive({
  behavior_to_change: '',
  triggers_description: '',
  relationship_impact: '',
  desired_changes: '',
})
const savedMsg = ref('')
const goals = ref([])
const goalForm = reactive({ title: '' })

async function loadAll() {
  const [aRes, gRes] = await Promise.all([api.get('/assessment'), api.get('/goals')])
  dimensions.value = aRes.data.dimensions
  latest.value = aRes.data.latest
  for (const d of dimensions.value) {
    scores[d.id] = Number(aRes.data.answers?.[d.id] || 5)
  }
  if (latest.value) {
    reflection.behavior_to_change = latest.value.behavior_to_change || ''
    reflection.triggers_description = latest.value.triggers_description || ''
    reflection.relationship_impact = latest.value.relationship_impact || ''
    reflection.desired_changes = latest.value.desired_changes || ''
  }
  goals.value = gRes.data.goals
}

async function saveAssessment() {
  savedMsg.value = ''
  const { data } = await api.post('/assessment', { scores, ...reflection })
  savedMsg.value = `Línea base guardada (${data.baseline_score}/10).`
  innerToast(`Línea base guardada (${data.baseline_score}/10) ✨`)
  await loadAll()
}

async function addGoal() {
  if (!goalForm.title.trim()) return
  await api.post('/goals', { title: goalForm.title })
  goalForm.title = ''
  await loadAll()
}

async function toggleGoal(g) {
  await api.patch(`/goals/${g.id}`, { status: g.status === 'achieved' ? 'active' : 'achieved' })
  await loadAll()
}

onMounted(loadAll)
</script>
