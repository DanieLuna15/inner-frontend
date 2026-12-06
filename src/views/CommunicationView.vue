<template>
  <div class="space-y-8">
    <div>
      <p class="text-xs uppercase tracking-[0.2em] text-[#C8A96A]">Hablar y escuchar mejor</p>
      <h2 class="font-display text-3xl text-[#F5F0E8] mt-1">Comunicación, escucha y reparación</h2>
      <p class="text-sm text-[#B8B0A4] mt-1">
        Revisa tus mensajes antes de enviarlos, practica la escucha activa y transforma errores en acciones reparadoras.
      </p>
    </div>

    <!-- Message Reviewer (Module 09) -->
    <section class="p-6 rounded-2xl bg-[#111A2E] border border-white/5 space-y-4">
      <h3 class="font-display text-2xl text-[#F5F0E8]">Revisor de mensajes antes de enviar</h3>
      <p class="text-xs text-[#B8B0A4]">
        INNER analiza tu borrador para advertir sobre acusaciones, generalizaciones, chantaje o presión. Nunca envía mensajes automáticamente.
      </p>
      <textarea
        v-model="draft"
        rows="4"
        placeholder="Escribe aquí el mensaje que estás pensando enviar..."
        class="w-full px-4 py-3 rounded-xl bg-[#0B1221] border border-white/10 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C8A96A]"
      ></textarea>
      <div class="flex flex-wrap items-center justify-between gap-3">
        <button @click="insertTemplate" type="button" class="text-xs text-[#C8A96A] hover:underline">
          Usar plantilla de comunicación asertiva
        </button>
        <button @click="reviewDraft" :disabled="!draft.trim()" class="px-5 py-2.5 rounded-xl bg-[#6E1D33] hover:bg-[#8C2743] text-sm font-medium disabled:opacity-40">
          Revisar tono del mensaje
        </button>
      </div>

      <div v-if="reviewResult" class="p-4 rounded-xl border space-y-3" :class="reviewResult.is_calm ? 'bg-emerald-950/30 border-emerald-500/30' : 'bg-amber-950/30 border-amber-500/30'">
        <p class="text-sm text-[#F5F0E8]">{{ reviewResult.summary }}</p>
        <ul v-if="reviewResult.warnings.length" class="space-y-2">
          <li v-for="w in reviewResult.warnings" :key="w.type" class="text-xs text-[#B8B0A4]">
            <strong class="text-amber-300">{{ w.type }}:</strong> {{ w.suggestion }}
          </li>
        </ul>
      </div>
    </section>

    <!-- Active Listening & Repair side by side -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <form @submit.prevent="saveListening" class="p-6 rounded-2xl bg-[#111A2E] border border-white/5 space-y-3">
        <h3 class="font-display text-2xl text-[#F5F0E8]">Escucha activa</h3>
        <input v-model="listenForm.what_communicated" required placeholder="¿Qué me está comunicando la otra persona?" class="w-full px-3.5 py-2 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        <input v-model="listenForm.emotion_expressed" placeholder="¿Qué emoción parece estar expresando?" class="w-full px-3.5 py-2 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        <input v-model="listenForm.can_acknowledge" placeholder="¿Qué puedo reconocer sin justificarme?" class="w-full px-3.5 py-2 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        <input v-model="listenForm.clarifying_question" placeholder="¿Qué pregunta respetuosa puedo hacer?" class="w-full px-3.5 py-2 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        <button class="px-5 py-2 rounded-xl bg-[#C8A96A] text-[#0A0E17] text-sm font-medium">Guardar ejercicio</button>
      </form>

      <form @submit.prevent="saveRepair" class="p-6 rounded-2xl bg-[#111A2E] border border-white/5 space-y-3">
        <h3 class="font-display text-2xl text-[#F5F0E8]">Responsabilidad y reparación</h3>
        <input v-model="repairForm.what_i_did" required placeholder="¿Qué hice?" class="w-full px-3.5 py-2 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        <input v-model="repairForm.consequence" placeholder="¿Qué consecuencia tuvo en la relación?" class="w-full px-3.5 py-2 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        <input v-model="repairForm.repair_action" placeholder="¿Qué acción reparadora concreta puedo realizar?" class="w-full px-3.5 py-2 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        <input v-model="repairForm.how_to_verify" placeholder="¿Cómo comprobaré que sostengo el cambio?" class="w-full px-3.5 py-2 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        <button class="px-5 py-2 rounded-xl bg-[#C8A96A] text-[#0A0E17] text-sm font-medium">Registrar reparación</button>
      </form>
    </div>

    <p v-if="notice" class="text-sm text-emerald-300">{{ notice }}</p>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import api from '../api/client'

const draft = ref('')
const reviewResult = ref(null)
const notice = ref('')

const listenForm = reactive({
  what_communicated: '',
  emotion_expressed: '',
  can_acknowledge: '',
  clarifying_question: '',
})

const repairForm = reactive({
  what_i_did: '',
  consequence: '',
  repair_action: '',
  how_to_verify: '',
})

function insertTemplate() {
  draft.value =
    'Cuando ocurrió ..., me sentí .... Reconozco que mi reacción ... y comprendo que pudo afectarte. Lo que necesito expresar es ... y me gustaría que podamos conversar cuando te sientas cómodo/a.'
}

async function reviewDraft() {
  const { data } = await api.post('/communication/review-message', { message: draft.value })
  reviewResult.value = data
}

async function saveListening() {
  await api.post('/emotions/active-listening', listenForm)
  Object.assign(listenForm, { what_communicated: '', emotion_expressed: '', can_acknowledge: '', clarifying_question: '' })
  notice.value = 'Ejercicio de escucha activa guardado.'
}

async function saveRepair() {
  await api.post('/emotions/repairs', repairForm)
  Object.assign(repairForm, { what_i_did: '', consequence: '', repair_action: '', how_to_verify: '' })
  notice.value = 'Plan de reparación registrado.'
}
</script>
