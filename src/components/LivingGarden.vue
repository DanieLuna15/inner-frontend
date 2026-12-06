<template>
  <section class="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#111A2E] via-[#131D33] to-[#0B1221] border border-[#C8A96A]/25 p-6 sm:p-8 shadow-2xl">
    <!-- Subtle ambient glow -->
    <div
      class="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl transition-opacity duration-1000"
      :class="waterFlash ? 'bg-[#C8A96A]/25 opacity-100' : 'bg-[#6E1D33]/20 opacity-70'"
    ></div>

    <div class="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <!-- Left: Interactive Living Plant SVG -->
      <div class="lg:col-span-5 flex flex-col items-center justify-center">
        <div
          @click="gentleTouch"
          class="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-[#0A0E17]/70 border border-[#C8A96A]/20 flex items-center justify-center cursor-pointer select-none group transition-transform duration-300 active:scale-95"
          title="Toca para darle un cuidado suave"
        >
          <!-- Water / Sparkle feedback -->
          <div v-if="floatingText" class="absolute -top-3 px-3 py-1 rounded-full bg-[#C8A96A] text-[#0A0E17] text-xs font-medium animate-bounce shadow-lg">
            {{ floatingText }}
          </div>

          <svg viewBox="0 0 220 220" class="w-48 h-48 sm:w-56 sm:h-56 overflow-visible">
            <!-- Soft moon/aura behind plant -->
            <circle
              cx="110"
              cy="105"
              :r="38 + stage * 6"
              fill="#C8A96A"
              :fill-opacity="0.06 + stage * 0.02"
              class="transition-all duration-700"
            />

            <!-- Pot / Soil -->
            <ellipse cx="110" cy="176" rx="46" ry="10" fill="#1F2937" />
            <path d="M72 176 L82 204 Q110 212 138 204 L148 176 Z" fill="#6E1D33" stroke="#C8A96A" stroke-opacity="0.35" stroke-width="1.5" />
            <ellipse cx="110" cy="176" rx="38" ry="6" fill="#2A1D24" />

            <!-- Seed (always visible at stage 0) -->
            <ellipse v-if="stage === 0" cx="110" cy="173" rx="8" ry="5" fill="#C8A96A" />

            <!-- Stem (grows with stage >= 1) -->
            <path
              v-if="stage >= 1"
              :d="stemPath"
              fill="none"
              stroke="#6EE7B7"
              stroke-width="4"
              stroke-linecap="round"
              class="transition-all duration-700"
            />

            <!-- Left Leaf (stage >= 2) -->
            <path
              v-if="stage >= 2"
              d="M110 148 C90 144, 76 130, 82 118 C96 120, 108 134, 110 148 Z"
              fill="#34D399"
              fill-opacity="0.85"
              class="transition-all duration-700 origin-bottom-right"
            />

            <!-- Right Leaf (stage >= 2) -->
            <path
              v-if="stage >= 2"
              d="M110 136 C130 130, 144 116, 138 104 C124 106, 112 122, 110 136 Z"
              fill="#10B981"
              fill-opacity="0.85"
              class="transition-all duration-700"
            />

            <!-- Bud (stage === 3) -->
            <g v-if="stage === 3">
              <path d="M110 100 C98 92, 100 74, 110 66 C120 74, 122 92, 110 100 Z" fill="#E11D48" fill-opacity="0.85" />
              <path d="M110 100 C104 92, 106 80, 110 74 C114 80, 116 92, 110 100 Z" fill="#FDE68A" fill-opacity="0.7" />
            </g>

            <!-- Full Bloom Flower (stage >= 4) -->
            <g v-if="stage >= 4" class="transition-all duration-700">
              <ellipse cx="110" cy="68" rx="14" ry="24" fill="#9F1239" />
              <ellipse cx="110" cy="68" rx="14" ry="24" fill="#BE123C" transform="rotate(60 110 82)" />
              <ellipse cx="110" cy="68" rx="14" ry="24" fill="#BE123C" transform="rotate(-60 110 82)" />
              <ellipse cx="110" cy="68" rx="12" ry="20" fill="#E11D48" transform="rotate(30 110 82)" />
              <ellipse cx="110" cy="68" rx="12" ry="20" fill="#E11D48" transform="rotate(-30 110 82)" />
              <circle cx="110" cy="82" r="10" fill="#DFC388" />
            </g>

            <!-- Floating golden fireflies / sparkles when blooming or touched -->
            <g v-if="stage >= 3 || waterFlash">
              <circle cx="72" cy="72" r="2.5" fill="#DFC388" class="animate-pulse" />
              <circle cx="152" cy="66" r="2" fill="#DFC388" class="animate-pulse" />
              <circle cx="146" cy="112" r="2" fill="#F5F0E8" class="animate-pulse" />
              <circle cx="68" cy="108" r="1.8" fill="#F5F0E8" class="animate-pulse" />
            </g>
          </svg>
        </div>

        <div class="mt-3 text-center">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A0E17] border border-[#C8A96A]/30 text-xs text-[#DFC388]">
            <Sparkles class="w-3.5 h-3.5" />
            {{ stageName }} · {{ vitality }} pts de cuidado
          </span>
        </div>
      </div>

      <!-- Right: Warm Interactive Care Actions (Zero long forms!) -->
      <div class="lg:col-span-7 space-y-5">
        <div>
          <p class="text-xs uppercase tracking-[0.2em] text-[#C8A96A]">Algo vivo que cuidamos</p>
          <h3 class="font-display text-3xl text-[#F5F0E8] mt-1">Nuestro Jardín INNER</h3>
          <p class="text-sm text-[#B8B0A4] mt-1 leading-relaxed">
            No se trata de llenar formularios: cada pausa consciente, cada detalle de gratitud y cada promesa cumplida hace crecer esta flor. Si un día es difícil, nunca se marchita; simplemente espera tu próximo gesto de cuidado.
          </p>
        </div>

        <!-- 1-Tap Care Buttons -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            @click="startBreathing"
            class="p-4 rounded-2xl bg-[#0B1221] hover:bg-[#17223B] border border-white/10 hover:border-[#C8A96A]/40 text-left transition-all flex items-start gap-3"
          >
            <span class="w-9 h-9 rounded-xl bg-[#6E1D33]/40 text-[#DFC388] flex items-center justify-center shrink-0">
              <Wind class="w-4 h-4" />
            </span>
            <div>
              <p class="text-sm font-medium text-[#F5F0E8]">Regar con calma</p>
              <p class="text-xs text-[#B8B0A4] mt-0.5">Respiración guiada de 15 seg</p>
            </div>
          </button>

          <button
            @click="showGratitude = !showGratitude"
            class="p-4 rounded-2xl bg-[#0B1221] hover:bg-[#17223B] border border-white/10 hover:border-[#C8A96A]/40 text-left transition-all flex items-start gap-3"
          >
            <span class="w-9 h-9 rounded-xl bg-[#C8A96A]/20 text-[#DFC388] flex items-center justify-center shrink-0">
              <Sun class="w-4 h-4" />
            </span>
            <div>
              <p class="text-sm font-medium text-[#F5F0E8]">Dar luz (Gratitud)</p>
              <p class="text-xs text-[#B8B0A4] mt-0.5">Un detalle lindo que valoras hoy</p>
            </div>
          </button>

          <button
            @click="quickWater('Escuché con atención')"
            class="p-4 rounded-2xl bg-[#0B1221] hover:bg-[#17223B] border border-white/10 hover:border-[#C8A96A]/40 text-left transition-all flex items-start gap-3"
          >
            <span class="w-9 h-9 rounded-xl bg-emerald-950/70 text-emerald-300 flex items-center justify-center shrink-0">
              <Droplets class="w-4 h-4" />
            </span>
            <div>
              <p class="text-sm font-medium text-[#F5F0E8]">Hoy escuché bien</p>
              <p class="text-xs text-[#B8B0A4] mt-0.5">Un toque para celebrar la escucha</p>
            </div>
          </button>

          <router-link
            to="/mi-relacion"
            class="p-4 rounded-2xl bg-[#0B1221] hover:bg-[#17223B] border border-white/10 hover:border-[#C8A96A]/40 text-left transition-all flex items-start gap-3"
          >
            <span class="w-9 h-9 rounded-xl bg-rose-950/70 text-rose-300 flex items-center justify-center shrink-0">
              <HeartHandshake class="w-4 h-4" />
            </span>
            <div>
              <p class="text-sm font-medium text-[#F5F0E8]">Tiempo juntos</p>
              <p class="text-xs text-[#B8B0A4] mt-0.5">Proponer un plan o acuerdo sano</p>
            </div>
          </router-link>
        </div>

        <!-- Mini interactive breathing bubble -->
        <div v-if="breathingActive" class="p-4 rounded-2xl bg-[#0A0E17] border border-[#C8A96A]/30 flex items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <span class="w-4 h-4 rounded-full bg-[#C8A96A] animate-ping"></span>
            <div>
              <p class="text-sm font-medium text-[#F5F0E8]">{{ breathPhase }}</p>
              <p class="text-xs text-[#B8B0A4]">Respira lento... estás cuidando tu calma y tu relación.</p>
            </div>
          </div>
          <span class="text-lg font-display text-[#C8A96A]">{{ breathSeconds }}s</span>
        </div>

        <!-- Mini 1-line gratitude note -->
        <form v-if="showGratitude" @submit.prevent="saveGratitude" class="flex gap-2">
          <input
            v-model="gratitudeText"
            required
            placeholder="Ej. Hoy agradecí su sonrisa / Le di su espacio con cariño..."
            class="flex-1 px-4 py-2.5 rounded-xl bg-[#0B1221] border border-[#C8A96A]/30 text-sm text-[#F5F0E8] focus:outline-none"
          />
          <button class="px-4 py-2.5 rounded-xl bg-[#C8A96A] text-[#0A0E17] text-sm font-medium hover:bg-[#DFC388]">
            Iluminar
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { Sparkles, Wind, Sun, Droplets, HeartHandshake } from 'lucide-vue-next'
import api from '../api/client'

const props = defineProps({
  indicators: {
    type: Object,
    default: () => ({}),
  },
})

const emit = defineEmits(['updated'])

const localBonus = ref(0)
const waterFlash = ref(false)
const floatingText = ref('')
const showGratitude = ref(false)
const gratitudeText = ref('')

const breathingActive = ref(false)
const breathSeconds = ref(15)
const breathPhase = ref('Inhala suave...')

const vitality = computed(() => {
  const i = props.indicators || {}
  return (
    (i.pauses_taken || 0) * 2 +
    (i.exercises_completed || 0) * 2 +
    (i.commitments_fulfilled || 0) * 3 +
    (i.reviews_completed || 0) * 2 +
    (i.goals_achieved || 0) * 4 +
    localBonus.value
  )
})

const stage = computed(() => {
  if (vitality.value >= 16) return 4
  if (vitality.value >= 10) return 3
  if (vitality.value >= 5) return 2
  if (vitality.value >= 1) return 1
  return 0
})

const stageName = computed(() => {
  return ['Semilla de intención', 'Primer brote', 'Creciendo con calma', 'Capullo listo', 'Flor en plenitud'][stage.value]
})

const stemPath = computed(() => {
  if (stage.value === 1) return 'M110 174 Q108 156 110 144'
  if (stage.value === 2) return 'M110 174 Q106 144 110 116'
  return 'M110 174 Q105 134 110 88'
})

function triggerFeedback(label) {
  floatingText.value = label
  waterFlash.value = true
  setTimeout(() => {
    floatingText.value = ''
    waterFlash.value = false
  }, 2200)
}

function gentleTouch() {
  triggerFeedback('Cuidado suave ✨')
}

async function quickWater(actionLabel) {
  localBonus.value += 2
  triggerFeedback('+2 Cuidado 💧')
  try {
    await api.post('/emotions/logs', {
      traffic_light: 'green',
      emotion: 'Calma y cuidado',
      intensity: 8,
      pause_taken: true,
      breathing_done: false,
      chosen_action: actionLabel,
    })
    emit('updated')
  } catch {
    // keep smooth UX
  }
}

function startBreathing() {
  if (breathingActive.value) return
  breathingActive.value = true
  breathSeconds.value = 15
  breathPhase.value = 'Inhala profundo (4s)...'

  const timer = setInterval(async () => {
    breathSeconds.value -= 1
    if (breathSeconds.value === 11) breathPhase.value = 'Sostén con calma (4s)...'
    if (breathSeconds.value === 7) breathPhase.value = 'Exhala despacio (6s)...'
    if (breathSeconds.value <= 0) {
      clearInterval(timer)
      breathingActive.value = false
      localBonus.value += 2
      triggerFeedback('Pausa hecha 🌿')
      try {
        await api.post('/emotions/logs', {
          traffic_light: 'green',
          emotion: 'Calma después de respirar',
          intensity: 7,
          pause_taken: true,
          breathing_done: true,
          chosen_action: 'Respiración guiada en el Jardín INNER',
        })
        emit('updated')
      } catch {
        // ignore
      }
    }
  }, 1000)
}

async function saveGratitude() {
  if (!gratitudeText.value.trim()) return
  const note = gratitudeText.value.trim()
  gratitudeText.value = ''
  showGratitude.value = false
  localBonus.value += 2
  triggerFeedback('Luz añadida ☀️')
  try {
    await api.post('/emotions/logs', {
      traffic_light: 'green',
      emotion: 'Gratitud',
      intensity: 9,
      pause_taken: true,
      breathing_done: false,
      chosen_action: note,
    })
    emit('updated')
  } catch {
    // ignore
  }
}
</script>
