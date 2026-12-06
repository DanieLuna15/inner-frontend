<template>
  <div class="space-y-8">
    <div>
      <p class="text-xs uppercase tracking-[0.2em] text-[#C8A96A]">Calma y claridad</p>
      <h2 class="font-display text-3xl text-[#F5F0E8] mt-1">Regulación emocional y pensamientos</h2>
      <p class="text-sm text-[#B8B0A4] mt-1">
        Haz una pausa antes de actuar, diferencia hechos de interpretaciones y trabaja los celos con claridad.
      </p>
    </div>

    <!-- Tabs -->
    <div class="flex flex-wrap gap-2">
      <button
        v-for="t in tabs"
        :key="t.id"
        @click="activeTab = t.id"
        class="px-4 py-2.5 rounded-xl text-sm transition-all border"
        :class="
          activeTab === t.id
            ? 'bg-[#6E1D33] border-[#C8A96A]/40 text-[#F5F0E8]'
            : 'bg-[#111A2E] border-white/5 text-[#B8B0A4] hover:text-[#F5F0E8]'
        "
      >
        {{ t.label }}
      </button>
    </div>

    <!-- TAB 1: Semáforo Emocional Didáctico -->
    <section v-if="activeTab === 'semaforo'" class="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#111A2E] to-[#0E1628] border border-[#C8A96A]/25 space-y-6 shadow-xl">
      <div class="space-y-2">
        <p class="text-sm font-medium text-[#F5F0E8]">1. ¿En qué color estás ahora mismo?</p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            @click="emoForm.traffic_light = 'red'"
            class="p-4 rounded-2xl border text-left transition-all"
            :class="emoForm.traffic_light === 'red' ? 'bg-rose-950/60 border-rose-500 scale-[1.01]' : 'bg-[#0B1221] border-white/10 opacity-75 hover:opacity-100'"
          >
            <p class="text-sm font-semibold text-rose-300">🔴 ROJO · Pausa</p>
            <p class="text-xs text-[#B8B0A4] mt-1">Muy alterado. Respira y no envíes mensajes impulsivos todavía.</p>
          </button>
          <button
            type="button"
            @click="emoForm.traffic_light = 'yellow'"
            class="p-4 rounded-2xl border text-left transition-all"
            :class="emoForm.traffic_light === 'yellow' ? 'bg-amber-950/50 border-amber-400 scale-[1.01]' : 'bg-[#0B1221] border-white/10 opacity-75 hover:opacity-100'"
          >
            <p class="text-sm font-semibold text-amber-300">🟡 AMARILLO · Reflexión</p>
            <p class="text-xs text-[#B8B0A4] mt-1">Bajando la intensidad. Diferencia hechos de interpretaciones.</p>
          </button>
          <button
            type="button"
            @click="emoForm.traffic_light = 'green'"
            class="p-4 rounded-2xl border text-left transition-all"
            :class="emoForm.traffic_light === 'green' ? 'bg-emerald-950/50 border-emerald-400 scale-[1.01]' : 'bg-[#0B1221] border-white/10 opacity-75 hover:opacity-100'"
          >
            <p class="text-sm font-semibold text-emerald-300">🟢 VERDE · Calma</p>
            <p class="text-xs text-[#B8B0A4] mt-1">Tranquilo. Listo para escuchar y conversar con respeto.</p>
          </button>
        </div>
      </div>

      <form @submit.prevent="saveEmotion" class="space-y-5">
        <div>
          <p class="text-sm font-medium text-[#F5F0E8] mb-2">2. Elige o escribe la emoción que sientes</p>
          <div class="flex flex-wrap gap-2 mb-3">
            <button
              v-for="em in emotionChips"
              :key="em"
              type="button"
              @click="emoForm.emotion = em"
              class="px-3.5 py-1.5 rounded-full text-xs border transition-all"
              :class="emoForm.emotion === em ? 'bg-[#C8A96A] border-[#C8A96A] text-[#0A0E17] font-medium' : 'bg-[#0B1221] border-white/10 text-[#B8B0A4]'"
            >
              {{ em }}
            </button>
          </div>
          <input v-model="emoForm.emotion" required placeholder="O escribe cómo te sientes..." class="w-full px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm text-[#F5F0E8]" />
        </div>

        <div class="p-4 rounded-2xl bg-[#0B1221] border border-white/5 space-y-2">
          <div class="flex justify-between text-sm">
            <span class="text-[#B8B0A4]">Intensidad</span>
            <span class="text-[#C8A96A] font-semibold">{{ emoForm.intensity }} / 10</span>
          </div>
          <input v-model.number="emoForm.intensity" type="range" min="1" max="10" class="w-full accent-[#C8A96A]" />
        </div>

        <div>
          <p class="text-sm font-medium text-[#F5F0E8] mb-2">3. ¿Qué acción sana eliges hacer ahora?</p>
          <div class="flex flex-wrap gap-2 mb-3">
            <button
              v-for="act in calmActions"
              :key="act"
              type="button"
              @click="emoForm.chosen_action = act"
              class="px-3 py-1.5 rounded-full text-xs border transition-all"
              :class="emoForm.chosen_action === act ? 'bg-emerald-950/70 border-emerald-400 text-emerald-200' : 'bg-[#0B1221] border-white/10 text-[#B8B0A4]'"
            >
              {{ act }}
            </button>
          </div>
          <input v-model="emoForm.chosen_action" placeholder="O escribe tu acción..." class="w-full px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm text-[#F5F0E8]" />
        </div>

        <div class="flex flex-wrap gap-6 text-sm text-[#B8B0A4]">
          <label class="flex items-center gap-2 cursor-pointer">
            <input v-model="emoForm.pause_taken" type="checkbox" class="accent-[#C8A96A]" />
            Hice una pausa consciente
          </label>
          <label class="flex items-center gap-2 cursor-pointer">
            <input v-model="emoForm.breathing_done" type="checkbox" class="accent-[#C8A96A]" />
            Respiré despacio (4-4-6)
          </label>
        </div>

        <button class="px-6 py-2.5 rounded-xl bg-[#C8A96A] text-[#0A0E17] text-sm font-medium hover:bg-[#DFC388]">
          Guardar registro emocional ✨
        </button>
      </form>
    </section>

    <!-- TAB 2: Hechos vs Suposiciones -->
    <section v-if="activeTab === 'pensamientos'" class="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#111A2E] to-[#0E1628] border border-[#C8A96A]/25 space-y-5 shadow-xl">
      <div class="p-4 rounded-2xl bg-[#0A0E17] border border-[#C8A96A]/20 text-xs text-[#DFC388]">
        Recuerda: la ausencia de respuesta o un silencio no demuestra por sí solo una intención negativa.
      </div>
      <form @submit.prevent="saveThought" class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs text-[#B8B0A4] mb-1.5">1. ¿Qué ocurrió realmente? (Hecho)</label>
          <textarea v-model="thoughtForm.fact" required rows="2" placeholder="Ej. No respondió mi mensaje en 2 horas" class="w-full px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm"></textarea>
        </div>
        <div>
          <label class="block text-xs text-[#B8B0A4] mb-1.5">2. ¿Qué estoy suponiendo?</label>
          <textarea v-model="thoughtForm.assumption" required rows="2" placeholder="Ej. Que está molesta o distante" class="w-full px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm"></textarea>
        </div>
        <div>
          <label class="block text-xs text-[#B8B0A4] mb-1.5">3. ¿Qué explicaciones alternativas existen?</label>
          <input v-model="thoughtForm.alternatives" placeholder="Ej. Está ocupada, cansada o necesita espacio" class="w-full px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        </div>
        <div>
          <label class="block text-xs text-[#B8B0A4] mb-1.5">4. ¿Qué puedo hacer sin intentar controlar?</label>
          <input v-model="thoughtForm.non_controlling_action" placeholder="Ej. Seguir con mi día y respetar su tiempo" class="w-full px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        </div>
        <div class="md:col-span-2 flex justify-end">
          <button class="px-6 py-2.5 rounded-xl bg-[#C8A96A] text-[#0A0E17] text-sm font-medium hover:bg-[#DFC388]">Guardar análisis ✨</button>
        </div>
      </form>
    </section>

    <!-- TAB 3: Celos e Inseguridad -->
    <section v-if="activeTab === 'celos'" class="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#111A2E] to-[#0E1628] border border-[#C8A96A]/25 space-y-5 shadow-xl">
      <p class="text-xs text-[#B8B0A4]">
        Trabaja tus detonantes con honestidad, sin vigilar ni convertir acciones externas en pruebas de fidelidad.
      </p>
      <form @submit.prevent="saveJealousy" class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="md:col-span-2">
          <label class="block text-xs text-[#B8B0A4] mb-1.5">¿Qué detonó mis celos?</label>
          <input v-model="jealousyForm.trigger_text" required class="w-full px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        </div>
        <div>
          <label class="block text-xs text-[#B8B0A4] mb-1.5">¿Qué emoción hay detrás?</label>
          <input v-model="jealousyForm.underlying_emotion" placeholder="Ej. Miedo al abandono, inseguridad" class="w-full px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        </div>
        <div>
          <label class="block text-xs text-[#B8B0A4] mb-1.5">¿Qué respuesta respetuosa elijo?</label>
          <input v-model="jealousyForm.chosen_response" placeholder="Ej. Expresar mi temor con calma sin acusar" class="w-full px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        </div>
        <div class="md:col-span-2 flex justify-end">
          <button class="px-6 py-2.5 rounded-xl bg-[#C8A96A] text-[#0A0E17] text-sm font-medium hover:bg-[#DFC388]">Guardar ejercicio ✨</button>
        </div>
      </form>
    </section>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import api from '../api/client'
import { innerToast } from '../utils/alert'

const activeTab = ref('semaforo')

const tabs = [
  { id: 'semaforo', label: 'Semáforo emocional' },
  { id: 'pensamientos', label: 'Hechos vs. Suposiciones' },
  { id: 'celos', label: 'Celos e inseguridad' },
]

const emotionChips = ['Ansiedad', 'Inseguridad', 'Enojo', 'Tristeza', 'Miedo', 'Celos', 'Calma', 'Gratitud']
const calmActions = [
  'Esperar 20 minutos antes de escribir',
  'Salir a caminar y despejarme',
  'Respirar profundo y soltar el celular',
  'Conversar con calma cuando esté en verde',
]

const emoForm = reactive({
  traffic_light: 'red',
  emotion: '',
  intensity: 7,
  impulse: '',
  chosen_action: '',
  pause_taken: true,
  breathing_done: false,
})

const thoughtForm = reactive({
  fact: '',
  assumption: '',
  alternatives: '',
  non_controlling_action: '',
})

const jealousyForm = reactive({
  trigger_text: '',
  underlying_emotion: '',
  chosen_response: '',
})

async function saveEmotion() {
  await api.post('/emotions/logs', emoForm)
  innerToast('Registro emocional guardado en privado ✨')
  emoForm.emotion = ''
  emoForm.chosen_action = ''
}

async function saveThought() {
  await api.post('/emotions/thoughts', thoughtForm)
  innerToast('Análisis de pensamiento guardado ✨')
  Object.assign(thoughtForm, { fact: '', assumption: '', alternatives: '', non_controlling_action: '' })
}

async function saveJealousy() {
  await api.post('/emotions/jealousy', jealousyForm)
  innerToast('Ejercicio de celos guardado ✨')
  Object.assign(jealousyForm, { trigger_text: '', underlying_emotion: '', chosen_response: '' })
}
</script>
