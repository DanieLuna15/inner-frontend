<template>
  <div class="space-y-8">
    <div>
      <p class="text-xs uppercase tracking-[0.2em] text-[#C8A96A]">Promesas contigo mismo</p>
      <h2 class="font-display text-3xl text-[#F5F0E8] mt-1">Mis compromisos</h2>
      <p class="text-sm text-[#B8B0A4] mt-1">
        Sostén con acciones concretas los cambios que dependen de ti. Estos registros son para tu propio crecimiento, no para presionar por perdón.
      </p>
    </div>

    <!-- New commitment -->
    <form @submit.prevent="createCommitment" class="p-6 rounded-2xl bg-[#111A2E] border border-white/5 space-y-4">
      <h3 class="font-display text-2xl text-[#F5F0E8]">Nuevo compromiso</h3>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="ex in quickExamples"
          :key="ex"
          type="button"
          @click="form.description = ex"
          class="text-xs px-3 py-1 rounded-full bg-[#0B1221] border border-white/10 text-[#B8B0A4] hover:border-[#C8A96A]/40 hover:text-[#F5F0E8]"
        >
          + {{ ex }}
        </button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input v-model="form.description" required placeholder="¿A qué me comprometo?" class="px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        <input v-model="form.frequency" placeholder="Frecuencia (Ej. Diaria, En cada discusión)" class="px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        <input v-model="form.reason" placeholder="Motivo personal" class="px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        <input v-model="form.expected_behavior" placeholder="Conducta concreta esperada" class="px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
      </div>
      <button class="px-6 py-2.5 rounded-xl bg-[#6E1D33] hover:bg-[#8C2743] text-sm font-medium">
        Guardar compromiso
      </button>
    </form>

    <!-- List -->
    <div v-if="commitments.length" class="space-y-4">
      <div v-for="c in commitments" :key="c.id" class="p-5 rounded-2xl bg-[#111A2E] border border-white/5 space-y-3">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <p class="text-base font-medium text-[#F5F0E8]">{{ c.description }}</p>
            <p class="text-xs text-[#B8B0A4] mt-0.5">{{ c.frequency }} <span v-if="c.reason">· {{ c.reason }}</span></p>
          </div>
          <div class="flex gap-2">
            <button @click="logReview(c.id, true)" class="px-3 py-1.5 rounded-lg text-xs bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-900/60">
              Lo cumplí hoy
            </button>
            <button @click="logReview(c.id, false)" class="px-3 py-1.5 rounded-lg text-xs bg-amber-950/60 border border-amber-500/40 text-amber-300 hover:bg-amber-900/60">
              Tuve dificultad
            </button>
          </div>
        </div>
        <div v-if="c.reviews?.length" class="pt-2 border-t border-white/5 flex flex-wrap gap-2">
          <span
            v-for="r in c.reviews"
            :key="r.id"
            class="text-[11px] px-2.5 py-0.5 rounded-full"
            :class="r.fulfilled ? 'bg-emerald-950/50 text-emerald-300' : 'bg-amber-950/50 text-amber-300'"
          >
            {{ r.fulfilled ? 'Cumplido' : 'Dificultad' }} · {{ new Date(r.reviewed_at).toLocaleDateString('es-ES') }}
          </span>
        </div>
      </div>
    </div>
    <p v-else class="text-sm text-[#B8B0A4]">Aún no has creado compromisos personales.</p>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import api from '../api/client'

const commitments = ref([])
const form = reactive({ description: '', frequency: 'Diaria', reason: '', expected_behavior: '' })

const quickExamples = [
  'No sacar conclusiones por falta de respuesta',
  'Escuchar antes de explicar o defenderme',
  'No insistir con mensajes cuando necesita espacio',
  'No discutir bajo efectos del alcohol',
  'Respetar los límites comunicados',
]

async function load() {
  const { data } = await api.get('/commitments')
  commitments.value = data.commitments
}

async function createCommitment() {
  await api.post('/commitments', form)
  Object.assign(form, { description: '', frequency: 'Diaria', reason: '', expected_behavior: '' })
  await load()
}

async function logReview(id, fulfilled) {
  await api.post(`/commitments/${id}/review`, { fulfilled })
  await load()
}

onMounted(load)
</script>
