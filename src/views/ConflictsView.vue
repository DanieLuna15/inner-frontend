<template>
  <div class="space-y-8">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <p class="text-xs uppercase tracking-[0.2em] text-[#C8A96A]">Espacio privado de reflexión</p>
        <h2 class="font-display text-3xl text-[#F5F0E8] mt-1">Registro de conflictos</h2>
        <p class="text-sm text-[#B8B0A4] mt-1">
          Un recorrido breve paso a paso para bajar la tensión, entender qué sentiste y elegir una mejor respuesta.
        </p>
      </div>
      <button
        @click="toggleWizard"
        class="px-5 py-2.5 rounded-xl bg-[#6E1D33] hover:bg-[#8C2743] text-sm font-medium transition-colors"
      >
        {{ showForm ? 'Cerrar recorrido' : '+ Tuve un conflicto' }}
      </button>
    </div>

    <!-- Didactic 4-Step Guided Wizard -->
    <section v-if="showForm" class="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#111A2E] to-[#0E1628] border border-[#C8A96A]/30 shadow-2xl space-y-6">
      <!-- Step Progress Header -->
      <div class="space-y-2">
        <div class="flex items-center justify-between text-xs text-[#B8B0A4]">
          <span class="text-[#C8A96A] font-medium">Paso {{ step }} de 4 · {{ stepTitles[step - 1] }}</span>
          <span>{{ Math.round((step / 4) * 100) }}%</span>
        </div>
        <div class="h-1.5 rounded-full bg-[#0A0E17] overflow-hidden">
          <div class="h-full bg-gradient-to-r from-[#6E1D33] to-[#C8A96A] transition-all duration-300" :style="{ width: (step / 4) * 100 + '%' }"></div>
        </div>
      </div>

      <!-- STEP 1: Tema y Hechos -->
      <div v-if="step === 1" class="space-y-5">
        <div>
          <p class="text-sm font-medium text-[#F5F0E8] mb-2">1. ¿Sobre qué tema fue el desacuerdo?</p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="c in categories"
              :key="c.id"
              type="button"
              @click="form.conflict_category_id = c.id"
              class="px-3.5 py-1.5 rounded-full text-xs border transition-all"
              :class="
                form.conflict_category_id === c.id
                  ? 'bg-[#6E1D33] border-[#C8A96A] text-[#F5F0E8]'
                  : 'bg-[#0B1221] border-white/10 text-[#B8B0A4] hover:border-white/25'
              "
            >
              {{ c.name }}
            </button>
          </div>
        </div>

        <div>
          <p class="text-sm font-medium text-[#F5F0E8] mb-1">¿Qué ocurrió objetivamente? (Solo hechos)</p>
          <p class="text-xs text-[#B8B0A4] mb-2">Tip: descríbelo como si una cámara lo hubiera grabado, sin adivinar intenciones.</p>
          <textarea
            v-model="form.situation"
            rows="3"
            placeholder="Ej. Quedamos de hablar en la noche, no respondió por dos horas y me empecé a alterar..."
            class="w-full px-4 py-3 rounded-2xl bg-[#0B1221] border border-white/10 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C8A96A]"
          ></textarea>
        </div>
      </div>

      <!-- STEP 2: Emoción e Intensidad -->
      <div v-if="step === 2" class="space-y-5">
        <div>
          <p class="text-sm font-medium text-[#F5F0E8] mb-2">2. ¿Qué emoción sentiste con más fuerza?</p>
          <div class="flex flex-wrap gap-2 mb-3">
            <button
              v-for="em in emotionChips"
              :key="em"
              type="button"
              @click="form.emotion = em"
              class="px-3.5 py-1.5 rounded-full text-xs border transition-all"
              :class="
                form.emotion === em
                  ? 'bg-[#C8A96A] border-[#C8A96A] text-[#0A0E17] font-medium'
                  : 'bg-[#0B1221] border-white/10 text-[#B8B0A4] hover:border-white/25'
              "
            >
              {{ em }}
            </button>
          </div>
          <input
            v-model="form.emotion"
            placeholder="O escribe otra emoción..."
            class="w-full px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm text-[#F5F0E8]"
          />
        </div>

        <div class="p-4 rounded-2xl bg-[#0B1221] border border-white/5 space-y-2">
          <div class="flex justify-between text-sm">
            <span class="text-[#B8B0A4]">Intensidad emocional</span>
            <span class="text-[#C8A96A] font-semibold">{{ form.intensity }} / 10</span>
          </div>
          <input v-model.number="form.intensity" type="range" min="1" max="10" class="w-full accent-[#C8A96A]" />
          <p class="text-[11px] text-[#B8B0A4]">
            {{ form.intensity >= 8 ? 'Activación alta: en este nivel conviene pausar antes de conversar.' : form.intensity >= 5 ? 'Activación moderada: buen momento para reflexionar.' : 'Activación baja: puedes analizarlo con claridad.' }}
          </p>
        </div>
      </div>

      <!-- STEP 3: Pensamiento y Reacción -->
      <div v-if="step === 3" class="space-y-4">
        <div>
          <p class="text-sm font-medium text-[#F5F0E8] mb-1">3. ¿Qué pensé automáticamente en ese momento?</p>
          <p class="text-xs text-[#B8B0A4] mb-2">Reconocer tu interpretación te ayuda a no confundirla con la realidad.</p>
          <textarea
            v-model="form.automatic_thought"
            rows="2"
            placeholder="Ej. Pensé que ya no le importaba o que estaba molesta conmigo..."
            class="w-full px-4 py-2.5 rounded-2xl bg-[#0B1221] border border-white/10 text-sm text-[#F5F0E8]"
          ></textarea>
        </div>
        <div>
          <p class="text-sm font-medium text-[#F5F0E8] mb-1">¿Cómo reaccioné yo?</p>
          <textarea
            v-model="form.personal_reaction"
            rows="2"
            placeholder="Ej. Le envié varios mensajes seguidos / me cerré en silencio..."
            class="w-full px-4 py-2.5 rounded-2xl bg-[#0B1221] border border-white/10 text-sm text-[#F5F0E8]"
          ></textarea>
        </div>
      </div>

      <!-- STEP 4: Necesidad, Alternativa y Aprendizaje -->
      <div v-if="step === 4" class="space-y-4">
        <div>
          <p class="text-sm font-medium text-[#F5F0E8] mb-2">4. ¿Qué alternativa sana eliges para la próxima vez?</p>
          <div class="flex flex-wrap gap-2 mb-3">
            <button
              v-for="alt in alternativeChips"
              :key="alt"
              type="button"
              @click="form.alternative_action = alt"
              class="px-3 py-1.5 rounded-full text-xs border transition-all"
              :class="
                form.alternative_action === alt
                  ? 'bg-emerald-950/70 border-emerald-400 text-emerald-200'
                  : 'bg-[#0B1221] border-white/10 text-[#B8B0A4] hover:border-white/25'
              "
            >
              {{ alt }}
            </button>
          </div>
          <input
            v-model="form.alternative_action"
            placeholder="O escribe tu propia alternativa..."
            class="w-full px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm text-[#F5F0E8]"
          />
        </div>
        <div>
          <p class="text-sm font-medium text-[#F5F0E8] mb-1">¿Qué aprendizaje te llevas hoy?</p>
          <input
            v-model="form.learning"
            placeholder="Una frase corta que quieras recordar..."
            class="w-full px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm text-[#F5F0E8]"
          />
        </div>
      </div>

      <!-- Wizard Footer Navigation -->
      <div class="flex items-center justify-between pt-3 border-t border-white/5">
        <button
          v-if="step > 1"
          type="button"
          @click="step--"
          class="px-4 py-2 rounded-xl border border-white/10 text-sm text-[#B8B0A4] hover:text-[#F5F0E8]"
        >
          ← Anterior
        </button>
        <div v-else></div>

        <button
          v-if="step < 4"
          type="button"
          @click="nextStep"
          class="px-6 py-2.5 rounded-xl bg-[#C8A96A] text-[#0A0E17] text-sm font-medium hover:bg-[#DFC388]"
        >
          Siguiente →
        </button>
        <button
          v-else
          type="button"
          @click="submitConflict"
          class="px-6 py-2.5 rounded-xl bg-[#6E1D33] hover:bg-[#8C2743] text-sm font-medium text-[#F5F0E8]"
        >
          Guardar aprendizaje ✨
        </button>
      </div>
    </section>

    <!-- Filter -->
    <div class="flex items-center gap-3">
      <select v-model="filterCategory" @change="loadConflicts" class="px-3.5 py-2 rounded-xl bg-[#111A2E] border border-white/10 text-sm text-[#F5F0E8]">
        <option value="">Todas las categorías</option>
        <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
      </select>
    </div>

    <!-- History -->
    <div v-if="conflicts.length" class="space-y-4">
      <article v-for="c in conflicts" :key="c.id" class="p-5 rounded-2xl bg-[#111A2E] border border-white/5 space-y-3">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-center gap-2.5 flex-wrap">
            <span class="px-2.5 py-0.5 rounded-full text-xs bg-[#6E1D33]/40 text-[#DFC388]">
              {{ c.category_name || 'General' }}
            </span>
            <span v-if="c.emotion" class="text-xs text-[#C8A96A]">{{ c.emotion }} ({{ c.intensity }}/10)</span>
            <span class="text-xs text-[#B8B0A4]">{{ new Date(c.occurred_at).toLocaleDateString('es-ES') }}</span>
          </div>
          <button @click="removeConflict(c.id)" class="text-xs text-[#B8B0A4] hover:text-rose-300">Eliminar</button>
        </div>
        <p class="text-sm text-[#F5F0E8]">{{ c.situation }}</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#B8B0A4] pt-2 border-t border-white/5">
          <p v-if="c.personal_reaction"><strong class="text-[#F5F0E8]">Mi reacción:</strong> {{ c.personal_reaction }}</p>
          <p v-if="c.alternative_action"><strong class="text-[#C8A96A]">Alternativa:</strong> {{ c.alternative_action }}</p>
          <p v-if="c.learning" class="md:col-span-2"><strong class="text-[#F5F0E8]">Aprendizaje:</strong> {{ c.learning }}</p>
        </div>
      </article>
    </div>
    <p v-else class="text-sm text-[#B8B0A4]">No hay conflictos registrados todavía.</p>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import api from '../api/client'
import { innerSwal, innerToast } from '../utils/alert'

const route = useRoute()
const categories = ref([])
const conflicts = ref([])
const filterCategory = ref('')
const showForm = ref(route.query.nuevo === '1')
const step = ref(1)

const stepTitles = ['Hechos y tema', 'Tu emoción', 'Pensamiento y reacción', 'Alternativa y aprendizaje']
const emotionChips = ['Inseguridad', 'Celos', 'Enojo', 'Tristeza', 'Miedo', 'Frustración', 'Ansiedad', 'Impotencia']
const alternativeChips = [
  'Hacer una pausa de 20 min antes de responder',
  'Preguntar con calma en lugar de suponer',
  'Escuchar primero sin justificarme',
  'Expresar cómo me sentí sin acusar',
]

const form = reactive({
  conflict_category_id: null,
  situation: '',
  emotion: '',
  intensity: 6,
  automatic_thought: '',
  personal_reaction: '',
  what_i_needed: '',
  alternative_action: '',
  learning: '',
})

function toggleWizard() {
  showForm.value = !showForm.value
  step.value = 1
}

function nextStep() {
  if (step.value === 1 && !form.situation.trim()) {
    innerToast('Cuéntanos brevemente qué ocurrió primero', 'info')
    return
  }
  step.value++
}

async function loadConflicts() {
  const params = filterCategory.value ? { category_id: filterCategory.value } : {}
  const { data } = await api.get('/conflicts', { params })
  conflicts.value = data.conflicts
}

async function submitConflict() {
  await api.post('/conflicts', form)
  Object.assign(form, {
    conflict_category_id: null,
    situation: '',
    emotion: '',
    intensity: 6,
    automatic_thought: '',
    personal_reaction: '',
    what_i_needed: '',
    alternative_action: '',
    learning: '',
  })
  step.value = 1
  showForm.value = false
  innerToast('Aprendizaje guardado en privado ✨', 'success')
  await loadConflicts()
}

async function removeConflict(id) {
  const res = await innerSwal.fire({
    title: '¿Eliminar este registro?',
    text: 'Se quitará de tu historial privado.',
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Eliminar',
    cancelButtonText: 'Cancelar',
    reverseButtons: true,
  })
  if (!res.isConfirmed) return
  await api.delete(`/conflicts/${id}`)
  await loadConflicts()
}

onMounted(async () => {
  const { data } = await api.get('/conflicts/categories')
  categories.value = data.categories
  await loadConflicts()
})
</script>
