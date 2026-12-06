<template>
  <div class="space-y-8">
    <!-- Greeting & Quick Calm Actions -->
    <section class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <p class="text-xs uppercase tracking-[0.2em] text-[#C8A96A]">Tu espacio privado</p>
        <h2 class="font-display text-4xl text-[#F5F0E8] mt-1">
          Hola, {{ auth.user?.name?.split(' ')[0] || 'bienvenido' }}
        </h2>
        <p class="text-sm text-[#B8B0A4] mt-1">
          Cada paso consciente cuenta. Concéntrate hoy en lo que depende de ti.
        </p>
      </div>
      <div class="flex flex-wrap gap-3">
        <router-link
          to="/emociones?modo=pausa"
          class="px-4 py-2.5 rounded-xl bg-[#6E1D33] hover:bg-[#8C2743] text-sm font-medium text-[#F5F0E8] transition-colors flex items-center gap-2"
        >
          <PauseCircle class="w-4 h-4 text-[#DFC388]" />
          Necesito hacer una pausa
        </router-link>
        <router-link
          to="/conflictos?nuevo=1"
          class="px-4 py-2.5 rounded-xl bg-[#111A2E] hover:bg-[#17223B] border border-[#C8A96A]/30 text-sm font-medium text-[#F5F0E8] transition-colors flex items-center gap-2"
        >
          <Flame class="w-4 h-4 text-[#C8A96A]" />
          Tuve un conflicto
        </router-link>
      </div>
    </section>

    <!-- Living Interactive Garden -->
    <LivingGarden :indicators="data?.indicators" @updated="loadDashboard" />

    <!-- Personalized Coherent Guidance (100% private) -->
    <section v-if="data?.recommendations?.length" class="space-y-3">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-xs uppercase tracking-[0.2em] text-[#C8A96A]">Guía personalizada · Privada</p>
          <h3 class="font-display text-2xl text-[#F5F0E8]">Recomendaciones para ti hoy</h3>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <article
          v-for="(rec, idx) in data.recommendations"
          :key="idx"
          class="p-5 rounded-2xl bg-[#111A2E] border border-[#C8A96A]/20 flex flex-col justify-between space-y-4"
        >
          <div class="space-y-2">
            <span class="inline-block text-[11px] px-2.5 py-0.5 rounded-full bg-[#6E1D33]/40 text-[#DFC388]">
              {{ rec.tag }}
            </span>
            <h4 class="text-base font-medium text-[#F5F0E8]">{{ rec.title }}</h4>
            <p class="text-xs text-[#B8B0A4] leading-relaxed">{{ rec.advice }}</p>
          </div>
          <router-link
            :to="rec.action_to"
            class="inline-flex items-center text-xs font-medium text-[#C8A96A] hover:text-[#DFC388] hover:underline"
          >
            {{ rec.action_label }} →
          </router-link>
        </article>
      </div>
    </section>

    <!-- Initial Assessment Banner if not done -->
    <section
      v-if="data && !data.has_initial_assessment"
      class="p-6 rounded-2xl bg-gradient-to-r from-[#111A2E] to-[#1B1626] border border-[#C8A96A]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div>
        <h3 class="text-base font-medium text-[#F5F0E8]">Completa tu evaluación inicial</h3>
        <p class="text-sm text-[#B8B0A4] mt-1">
          Establece tu punto de partida privado en las 12 dimensiones clave para organizar tu proceso.
        </p>
      </div>
      <router-link
        to="/proceso"
        class="shrink-0 px-4 py-2 rounded-xl bg-[#C8A96A] text-[#0A0E17] text-sm font-medium hover:bg-[#DFC388] transition-colors"
      >
        Comenzar evaluación
      </router-link>
    </section>

    <!-- Non-blaming Indicators -->
    <section class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="p-4 rounded-2xl bg-[#111A2E] border border-white/5"
      >
        <p class="text-2xl font-display text-[#C8A96A]">{{ stat.value }}</p>
        <p class="text-xs text-[#B8B0A4] mt-1 leading-snug">{{ stat.label }}</p>
      </div>
    </section>

    <!-- Evolution: Improvement & Dip Tracker -->
    <section v-if="data?.evolution" class="p-6 rounded-2xl bg-[#111A2E] border border-white/5 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p class="text-xs uppercase tracking-[0.2em] text-[#C8A96A]">Seguimiento de tendencia</p>
          <h3 class="font-display text-2xl text-[#F5F0E8]">Evolución semanal (Mejora / Alerta)</h3>
        </div>
        <span
          class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border self-start sm:self-auto"
          :class="{
            'bg-emerald-950/60 border-emerald-500/40 text-emerald-300': data.evolution.direction === 'up',
            'bg-amber-950/60 border-amber-500/40 text-amber-300': data.evolution.direction === 'down',
            'bg-[#0B1221] border-white/10 text-[#DFC388]': data.evolution.direction === 'steady',
          }"
        >
          {{
            data.evolution.direction === 'up'
              ? `En mejora (+${data.evolution.delta} pts)`
              : data.evolution.direction === 'down'
                ? `Semana exigente (${data.evolution.delta} pts) · Cuida tus pausas`
                : 'Ritmo estable'
          }}
        </span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-end">
        <!-- Weekly Bar Chart -->
        <div class="space-y-2">
          <p class="text-xs text-[#B8B0A4]">Promedio de evaluaciones semanales (escala 1–10)</p>
          <div v-if="data.evolution.weekly_trend.length" class="h-32 flex items-end gap-3 pt-4 px-2 rounded-xl bg-[#0B1221] border border-white/5">
            <div
              v-for="w in data.evolution.weekly_trend"
              :key="w.week"
              class="flex-1 flex flex-col items-center justify-end h-full gap-1 pb-2"
            >
              <span class="text-[11px] text-[#DFC388] font-medium">{{ w.score }}</span>
              <div
                class="w-full max-w-[36px] rounded-t-lg bg-gradient-to-t from-[#6E1D33] to-[#C8A96A] transition-all duration-500"
                :style="{ height: Math.max(12, (w.score / 10) * 76) + 'px' }"
              ></div>
              <span class="text-[10px] text-[#B8B0A4] truncate">{{ w.week.slice(5) }}</span>
            </div>
          </div>
          <p v-else class="p-4 rounded-xl bg-[#0B1221] border border-white/5 text-xs text-[#B8B0A4]">
            Completa tu primera <router-link to="/evaluaciones" class="text-[#C8A96A] underline">Evaluación semanal</router-link> para ver aquí tu gráfica de mejora o caída.
          </p>
        </div>

        <!-- 7-Day Emotional Balance -->
        <div class="space-y-3">
          <p class="text-xs text-[#B8B0A4]">Balance emocional de los últimos 7 días</p>
          <div class="h-3 rounded-full overflow-hidden bg-[#0B1221] flex border border-white/5">
            <div class="bg-emerald-400 transition-all duration-500" :style="{ width: (data.evolution.last_7_days.green / data.evolution.last_7_days.total) * 100 + '%' }"></div>
            <div class="bg-amber-400 transition-all duration-500" :style="{ width: (data.evolution.last_7_days.yellow / data.evolution.last_7_days.total) * 100 + '%' }"></div>
            <div class="bg-rose-500 transition-all duration-500" :style="{ width: (data.evolution.last_7_days.red / data.evolution.last_7_days.total) * 100 + '%' }"></div>
          </div>
          <div class="flex flex-wrap gap-4 text-xs text-[#B8B0A4]">
            <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-emerald-400"></span> Calma: {{ data.evolution.last_7_days.green }}</span>
            <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-amber-400"></span> Reflexión: {{ data.evolution.last_7_days.yellow }}</span>
            <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-rose-500"></span> Tensión: {{ data.evolution.last_7_days.red }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Main 2-column summary -->
    <section class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Active Goal & Commitments -->
      <div class="p-6 rounded-2xl bg-[#111A2E] border border-white/5 space-y-5">
        <div class="flex items-center justify-between">
          <h3 class="font-display text-2xl text-[#F5F0E8]">Compromisos activos</h3>
          <router-link to="/compromisos" class="text-xs text-[#C8A96A] hover:underline">Ver todos</router-link>
        </div>

        <div v-if="data?.active_goal" class="p-4 rounded-xl bg-[#0B1221] border border-[#C8A96A]/20">
          <p class="text-[11px] uppercase tracking-wider text-[#C8A96A]">Objetivo principal</p>
          <p class="text-sm text-[#F5F0E8] font-medium mt-1">{{ data.active_goal.title }}</p>
        </div>

        <ul v-if="data?.pending_commitments?.length" class="space-y-2.5">
          <li
            v-for="c in data.pending_commitments"
            :key="c.id"
            class="p-3.5 rounded-xl bg-[#0B1221] border border-white/5 flex items-start justify-between gap-3"
          >
            <div>
              <p class="text-sm text-[#F5F0E8]">{{ c.description }}</p>
              <p class="text-xs text-[#B8B0A4] mt-0.5">{{ c.frequency }}</p>
            </div>
            <span class="text-[11px] px-2 py-0.5 rounded-full bg-[#6E1D33]/40 text-[#DFC388]">Activo</span>
          </li>
        </ul>
        <p v-else class="text-sm text-[#B8B0A4]">
          Aún no has registrado compromisos personales. Define acciones concretas que dependan solo de ti.
        </p>
      </div>

      <!-- Recent Emotional Logs & Patterns -->
      <div class="p-6 rounded-2xl bg-[#111A2E] border border-white/5 space-y-5">
        <div class="flex items-center justify-between">
          <h3 class="font-display text-2xl text-[#F5F0E8]">Pulso emocional reciente</h3>
          <router-link to="/emociones" class="text-xs text-[#C8A96A] hover:underline">Semáforo</router-link>
        </div>

        <ul v-if="data?.recent_emotions?.length" class="space-y-2.5">
          <li
            v-for="e in data.recent_emotions"
            :key="e.id"
            class="p-3.5 rounded-xl bg-[#0B1221] border border-white/5 flex items-center justify-between gap-3"
          >
            <div class="flex items-center gap-3">
              <span
                class="w-2.5 h-2.5 rounded-full shrink-0"
                :class="{
                  'bg-rose-500': e.traffic_light === 'red',
                  'bg-amber-400': e.traffic_light === 'yellow',
                  'bg-emerald-400': e.traffic_light === 'green',
                }"
              ></span>
              <div>
                <p class="text-sm text-[#F5F0E8]">{{ e.emotion }} <span class="text-xs text-[#B8B0A4]">({{ e.intensity }}/10)</span></p>
                <p v-if="e.chosen_action" class="text-xs text-[#B8B0A4] truncate max-w-xs">{{ e.chosen_action }}</p>
              </div>
            </div>
            <span v-if="e.pause_taken" class="text-[11px] text-[#C8A96A]">Pausa hecha</span>
          </li>
        </ul>
        <p v-else class="text-sm text-[#B8B0A4]">
          Todavía no hay registros emocionales. Usa el semáforo emocional cuando sientas tensión o calma.
        </p>

        <div v-if="data?.recurring_categories?.length" class="pt-3 border-t border-white/5">
          <p class="text-xs uppercase tracking-wider text-[#B8B0A4] mb-2">Temas más registrados</p>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="cat in data.recurring_categories"
              :key="cat.name"
              class="px-3 py-1 rounded-full text-xs bg-[#0B1221] border border-white/10 text-[#F5F0E8]"
            >
              {{ cat.name }} · {{ cat.total }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Fundamental Principle Reminder -->
    <section class="p-5 rounded-2xl bg-[#0A0E17] border border-white/5 text-center">
      <p class="text-xs text-[#B8B0A4] max-w-2xl mx-auto leading-relaxed">
        <span class="text-[#C8A96A]">Principio INNER:</span> Diferencia lo que depende de ti, lo que depende de tu pareja, lo que depende de ambos y lo que no puedes controlar. Tus registros son privados y no reemplazan acompañamiento profesional.
      </p>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { PauseCircle, Flame } from 'lucide-vue-next'
import { useAuthStore } from '../stores/auth'
import api from '../api/client'
import LivingGarden from '../components/LivingGarden.vue'

const auth = useAuthStore()
const data = ref(null)

async function loadDashboard() {
  const res = await api.get('/dashboard')
  data.value = res.data
}

const stats = computed(() => {
  const ind = data.value?.indicators || {}
  return [
    { label: 'Pausas conscientes', value: ind.pauses_taken ?? 0 },
    { label: 'Ejercicios hechos', value: ind.exercises_completed ?? 0 },
    { label: 'Compromisos cumplidos', value: ind.commitments_fulfilled ?? 0 },
    { label: 'Conflictos analizados', value: ind.conflicts_logged ?? 0 },
    { label: 'Evaluaciones semanales', value: ind.reviews_completed ?? 0 },
    { label: 'Objetivos logrados', value: ind.goals_achieved ?? 0 },
  ]
})

onMounted(loadDashboard)
</script>
