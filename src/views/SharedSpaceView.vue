<template>
  <div class="space-y-8">
    <div>
      <p class="text-xs uppercase tracking-[0.2em] text-[#C8A96A]">Nuestro espacio compartido</p>
      <h2 class="font-display text-3xl text-[#F5F0E8] mt-1">Mi relación (Espacio compartido)</h2>
      <p class="text-sm text-[#B8B0A4] mt-1">
        Opcional y voluntario. Tus diarios, conflictos y evaluaciones individuales siguen siendo siempre privados.
      </p>
    </div>

    <!-- Incoming Invitations -->
    <section v-if="state?.incoming_invitations?.length" class="p-5 rounded-2xl bg-[#1B1626] border border-[#C8A96A]/40 space-y-3">
      <h3 class="text-base font-medium text-[#F5F0E8]">Invitaciones pendientes</h3>
      <div v-for="inv in state.incoming_invitations" :key="inv.id" class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p class="text-sm text-[#B8B0A4]">
          <strong class="text-[#F5F0E8]">{{ inv.inviter_name }}</strong> te invitó al espacio "{{ inv.space_name }}".
        </p>
        <div class="flex gap-2">
          <button @click="respondInv(inv.id, true)" class="px-4 py-1.5 rounded-lg bg-[#C8A96A] text-[#0A0E17] text-xs font-medium">Aceptar</button>
          <button @click="respondInv(inv.id, false)" class="px-4 py-1.5 rounded-lg bg-white/5 text-[#B8B0A4] text-xs">Rechazar</button>
        </div>
      </div>
    </section>

    <!-- Rejoin Previous Space (Preserves all flowers, agreements & memories) -->
    <section v-if="state && !state.space && state.previous_spaces?.length" class="p-6 rounded-2xl bg-gradient-to-r from-[#111A2E] to-[#1B1626] border border-[#C8A96A]/40 space-y-3">
      <h3 class="font-display text-2xl text-[#F5F0E8]">Volver a tu espacio anterior</h3>
      <p class="text-xs text-[#B8B0A4]">
        Tu ramo de flores, acuerdos, conversaciones y recuerdos siguen guardados intactos.
      </p>
      <div v-for="ps in state.previous_spaces" :key="ps.id" class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <p class="text-sm font-medium text-[#DFC388]">{{ ps.name }}</p>
        <button @click="rejoinSpace(ps.id)" class="px-5 py-2 rounded-xl bg-[#C8A96A] text-[#0A0E17] text-sm font-medium hover:bg-[#DFC388]">
          Volver y recuperar todo
        </button>
      </div>
    </section>

    <!-- No active space yet -->
    <section v-if="state && !state.space" class="p-6 rounded-2xl bg-[#111A2E] border border-white/5 space-y-4">
      <h3 class="font-display text-2xl text-[#F5F0E8]">Crear espacio compartido</h3>
      <p class="text-xs text-[#B8B0A4]">
        Solo se activará en conjunto cuando la otra persona acepte voluntariamente la invitación. Puedes usar INNER de forma individual el tiempo que necesites.
      </p>
      <form @submit.prevent="createSpace" class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input v-model="spaceForm.name" required placeholder="Nombre del espacio (Ej. Nuestro camino)" class="px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        <input v-model="spaceForm.partner_email" type="email" required placeholder="Correo de tu pareja" class="px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
        <div class="md:col-span-2">
          <button class="px-6 py-2.5 rounded-xl bg-[#6E1D33] hover:bg-[#8C2743] text-sm font-medium">Enviar invitación</button>
        </div>
      </form>
    </section>

    <!-- Active Shared Space -->
    <template v-if="state?.space">
      <section class="p-6 rounded-2xl bg-[#111A2E] border border-[#C8A96A]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 class="font-display text-2xl text-[#F5F0E8]">{{ state.space.name }}</h3>
          <p class="text-xs text-[#B8B0A4] mt-1">
            Participantes: {{ state.members.map((m) => m.name).join(' · ') }}
          </p>
        </div>
        <button @click="leaveSpace" class="px-4 py-2 rounded-xl border border-white/10 text-xs text-[#B8B0A4] hover:text-rose-300">
          Abandonar espacio compartido
        </button>
      </section>

      <!-- Shared Interactive Living Garden (Both partners nurture it together in real time!) -->
      <section class="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#111A2E] via-[#151E34] to-[#0B1221] border border-[#C8A96A]/30 p-6 sm:p-8 space-y-6 shadow-2xl">
        <!-- Ambient live glow -->
        <div
          class="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl transition-all duration-1000"
          :class="gardenFlash ? 'bg-[#C8A96A]/30 scale-110' : 'bg-[#6E1D33]/20 scale-100'"
        ></div>

        <div class="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div class="lg:col-span-4 flex flex-col items-center">
            <div class="relative w-52 h-52 rounded-full bg-[#0A0E17]/80 border border-[#C8A96A]/30 flex items-center justify-center shadow-inner">
              <!-- Expanding halo ripple on care -->
              <div v-if="gardenFlash" class="pointer-events-none absolute inset-0 rounded-full border-2 border-[#DFC388]/60 animate-halo"></div>

              <!-- Floating animated particles -->
              <div class="pointer-events-none absolute inset-0 overflow-visible">
                <span
                  v-for="p in particles"
                  :key="p.id"
                  class="absolute text-lg animate-float-up select-none"
                  :style="{ left: p.x + '%', top: p.y + '%', animationDelay: p.delay + 'ms' }"
                >
                  {{ p.symbol }}
                </span>
              </div>

              <div v-if="gardenFlash" class="absolute -top-4 z-10 px-3.5 py-1 rounded-full bg-[#C8A96A] text-[#0A0E17] text-xs font-medium shadow-lg whitespace-nowrap">
                {{ gardenFlash }}
              </div>

              <svg viewBox="0 0 220 220" class="w-44 h-44 overflow-visible">
                <circle cx="110" cy="105" :r="42 + Math.min(flowersCompleted, 5) * 6" fill="#C8A96A" :fill-opacity="0.08 + Math.min(flowersCompleted, 5) * 0.02" class="transition-all duration-700" />
                <ellipse cx="110" cy="176" rx="48" ry="10" fill="#1F2937" />
                <path d="M70 176 L80 204 Q110 212 140 204 L150 176 Z" fill="#6E1D33" stroke="#C8A96A" stroke-opacity="0.45" stroke-width="1.5" />

                <!-- Swaying Living Bouquet -->
                <g class="animate-sway">
                  <!-- Flower 2: Girasol dorado (left) -->
                  <g v-if="flowersCompleted >= 2">
                    <path d="M104 174 Q82 142 74 102" fill="none" stroke="#34D399" stroke-width="3" stroke-linecap="round" />
                    <circle cx="74" cy="96" r="13" fill="#F59E0B" />
                    <circle cx="74" cy="96" r="7" fill="#78350F" />
                  </g>

                  <!-- Flower 3: Tulipán cálido (right) -->
                  <g v-if="flowersCompleted >= 3">
                    <path d="M116 174 Q138 142 146 104" fill="none" stroke="#10B981" stroke-width="3" stroke-linecap="round" />
                    <path d="M135 104 Q146 80 157 104 Q146 112 135 104 Z" fill="#FB7185" />
                  </g>

                  <!-- Flower 4: Lavanda serena (far left) -->
                  <g v-if="flowersCompleted >= 4">
                    <path d="M100 174 Q70 150 56 122" fill="none" stroke="#6EE7B7" stroke-width="2.5" stroke-linecap="round" />
                    <circle cx="56" cy="118" r="5" fill="#A78BFA" />
                    <circle cx="60" cy="110" r="4.5" fill="#C4B5FD" />
                    <circle cx="54" cy="103" r="4" fill="#A78BFA" />
                  </g>

                  <!-- Flower 5: Orquídea nocturna (far right) -->
                  <g v-if="flowersCompleted >= 5">
                    <path d="M120 174 Q150 150 164 122" fill="none" stroke="#6EE7B7" stroke-width="2.5" stroke-linecap="round" />
                    <ellipse cx="164" cy="114" rx="9" ry="6" fill="#E879F9" />
                    <ellipse cx="164" cy="114" rx="6" ry="9" fill="#C084FC" />
                    <circle cx="164" cy="114" r="3.5" fill="#FDE68A" />
                  </g>

                  <!-- Center Main Flower (Rosa borgoña or current growing stage) -->
                  <ellipse v-if="flowersCompleted === 0 && sharedStage === 0" cx="110" cy="173" rx="8" ry="5" fill="#C8A96A" />
                  <path v-if="flowersCompleted >= 1 || sharedStage >= 1" :d="flowersCompleted === 0 && sharedStage === 1 ? 'M110 174 Q108 156 110 144' : 'M110 174 Q106 134 110 86'" fill="none" stroke="#6EE7B7" stroke-width="4" stroke-linecap="round" />
                  <path v-if="flowersCompleted >= 1 || sharedStage >= 2" d="M110 148 C90 144, 76 130, 82 118 C96 120, 108 134, 110 148 Z" fill="#34D399" />
                  <path v-if="flowersCompleted >= 1 || sharedStage >= 2" d="M110 136 C130 130, 144 116, 138 104 C124 106, 112 122, 110 136 Z" fill="#10B981" />
                  <g v-if="flowersCompleted === 0 && sharedStage === 3">
                    <path d="M110 100 C98 92, 100 74, 110 66 C120 74, 122 92, 110 100 Z" fill="#E11D48" />
                  </g>
                  <g v-if="flowersCompleted >= 1">
                    <ellipse cx="110" cy="68" rx="14" ry="24" fill="#9F1239" />
                    <ellipse cx="110" cy="68" rx="14" ry="24" fill="#BE123C" transform="rotate(60 110 82)" />
                    <ellipse cx="110" cy="68" rx="14" ry="24" fill="#BE123C" transform="rotate(-60 110 82)" />
                    <ellipse cx="110" cy="68" rx="12" ry="20" fill="#E11D48" transform="rotate(30 110 82)" />
                    <ellipse cx="110" cy="68" rx="12" ry="20" fill="#E11D48" transform="rotate(-30 110 82)" />
                    <circle cx="110" cy="82" r="10" fill="#DFC388" />
                  </g>
                </g>

                <!-- Ambient fireflies -->
                <circle cx="64" cy="76" r="2.2" fill="#DFC388" class="animate-pulse" />
                <circle cx="156" cy="68" r="2" fill="#DFC388" class="animate-pulse" />
                <circle cx="148" cy="118" r="1.8" fill="#F5F0E8" class="animate-pulse" />
              </svg>
            </div>
            <div class="mt-3 flex flex-wrap items-center justify-center gap-2">
              <span class="px-3 py-1 rounded-full bg-[#0A0E17] border border-[#C8A96A]/30 text-xs text-[#DFC388]">
                {{ flowersCompleted }} {{ flowersCompleted === 1 ? 'flor' : 'flores' }} en el ramo · {{ state.garden?.total_points || 0 }} pts
              </span>
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-[11px] text-emerald-300">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                En vivo
              </span>
            </div>

            <!-- Next Flower Progress Bar -->
            <div class="w-full max-w-xs mt-3 space-y-1">
              <div class="flex justify-between text-[11px] text-[#B8B0A4]">
                <span>Próxima: <strong class="text-[#F5F0E8]">{{ nextFlower.name }}</strong></span>
                <span>{{ currentFlowerPoints }} / 20 pts</span>
              </div>
              <div class="h-1.5 rounded-full bg-[#0A0E17] overflow-hidden border border-white/5">
                <div class="h-full bg-gradient-to-r from-[#6E1D33] to-[#C8A96A] transition-all duration-500" :style="{ width: (currentFlowerPoints / 20) * 100 + '%' }"></div>
              </div>
              <p class="text-[10px] text-[#B8B0A4] text-center">
                Tus cuidados con puntos hoy: {{ state.garden?.today_my_cares || 0 }} / {{ state.garden?.daily_care_limit || 3 }}
              </p>
            </div>
          </div>

          <div class="lg:col-span-8 space-y-4">
            <div>
              <p class="text-xs uppercase tracking-[0.2em] text-[#C8A96A]">Cuidado en equipo</p>
              <h3 class="font-display text-3xl text-[#F5F0E8] mt-1">Nuestro Jardín Compartido</h3>
              <p class="text-xs text-[#B8B0A4] mt-1">
                <span v-if="state.garden?.today_contributors?.length">
                  Hoy cuidaron el jardín: <strong class="text-[#DFC388]">{{ state.garden.today_contributors.join(' y ') }}</strong>.
                </span>
                <span v-else>
                  Aún nadie ha regado el jardín hoy. ¡Sé el primero en dejar un gesto de cariño!
                </span>
              </p>
            </div>

            <div class="flex flex-wrap gap-2">
              <button @click="care('water', 'Regué nuestro jardín con calma y cariño 💧')" class="px-4 py-2 rounded-xl bg-[#0B1221] hover:bg-[#17223B] border border-white/10 text-xs text-[#F5F0E8]">
                💧 Regar juntos
              </button>
              <button @click="care('kindness', 'Te mando un abrazo y tranquilidad hoy 🤍')" class="px-4 py-2 rounded-xl bg-[#0B1221] hover:bg-[#17223B] border border-white/10 text-xs text-[#F5F0E8]">
                🤍 Enviar abrazo
              </button>
              <button @click="care('sunlight', 'Hoy elegí escucharte con paciencia ☀️')" class="px-4 py-2 rounded-xl bg-[#0B1221] hover:bg-[#17223B] border border-white/10 text-xs text-[#F5F0E8]">
                ☀️ Dar luz
              </button>
              <button @click="sendCalmPause" class="px-4 py-2 rounded-xl bg-[#6E1D33]/40 hover:bg-[#6E1D33]/70 border border-[#C8A96A]/30 text-xs text-[#DFC388]">
                🕊️ Necesito 20 min para calmarme
              </button>
            </div>

            <form @submit.prevent="sendCustomNote" class="flex gap-2">
              <input
                v-model="gardenNote"
                required
                placeholder="Deja un detalle bonito o un recuerdo para ambos..."
                class="flex-1 px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C8A96A]"
              />
              <button class="px-5 py-2.5 rounded-xl bg-[#C8A96A] text-[#0A0E17] text-sm font-medium hover:bg-[#DFC388]">
                Guardar
              </button>
            </form>

            <!-- Recent Shared Care Feed -->
            <div v-if="state.garden?.actions?.length" class="space-y-2 max-h-44 overflow-y-auto pr-1">
              <div
                v-for="act in state.garden.actions"
                :key="act.id"
                class="px-3.5 py-2.5 rounded-xl bg-[#0A0E17]/70 border border-white/5 flex items-center justify-between gap-3 text-xs"
              >
                <p class="text-[#F5F0E8]">
                  <strong class="text-[#C8A96A]">{{ act.user_name }}:</strong> {{ act.message }}
                </p>
                <span class="text-[#B8B0A4] shrink-0">{{ new Date(act.created_at).toLocaleDateString('es-ES') }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Daily Question for Both Partners -->
      <section v-if="state.daily_question" class="p-6 rounded-2xl bg-gradient-to-r from-[#111A2E] to-[#172038] border border-[#C8A96A]/25 space-y-4">
        <div>
          <p class="text-xs uppercase tracking-[0.2em] text-[#C8A96A]">Conexión diaria</p>
          <h3 class="font-display text-2xl text-[#F5F0E8] mt-1">{{ state.daily_question.question }}</h3>
        </div>
        <form @submit.prevent="submitDailyAnswer" class="flex flex-col sm:flex-row gap-2">
          <input
            v-model="dailyAnswer"
            required
            placeholder="Escribe tu respuesta con cariño..."
            class="flex-1 px-4 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C8A96A]"
          />
          <button class="px-5 py-2.5 rounded-xl bg-[#C8A96A] text-[#0A0E17] text-sm font-medium hover:bg-[#DFC388]">
            Responder
          </button>
        </form>
        <div v-if="state.daily_question.answers?.length" class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div
            v-for="ans in state.daily_question.answers"
            :key="ans.id"
            class="p-3.5 rounded-xl bg-[#0B1221] border border-white/5"
          >
            <p class="text-xs font-medium text-[#C8A96A]">{{ ans.user_name }}</p>
            <p class="text-sm text-[#F5F0E8] mt-1">{{ ans.answer_text }}</p>
          </div>
        </div>
      </section>

      <!-- Calm Conversations / Differences to Resolve Together -->
      <section class="p-6 rounded-2xl bg-[#111A2E] border border-white/5 space-y-4">
        <div>
          <h3 class="font-display text-2xl text-[#F5F0E8]">Temas para conversar con calma</h3>
          <p class="text-xs text-[#B8B0A4] mt-1">
            Un espacio respetuoso para hablar de diferencias sin acusaciones. Al resolver un tema juntos, también hacen crecer su ramo.
          </p>
        </div>

        <form @submit.prevent="addConversation" class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input v-model="convForm.topic" required placeholder="Tema que quiero conversar" class="px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
          <input v-model="convForm.how_i_felt" required placeholder="Cómo me sentí (sin acusar)" class="px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
          <input v-model="convForm.desired_agreement" placeholder="Qué me gustaría acordar" class="px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
          <div class="md:col-span-3 flex justify-end">
            <button class="px-5 py-2 rounded-xl bg-[#6E1D33] hover:bg-[#8C2743] text-sm font-medium">
              Proponer conversación
            </button>
          </div>
        </form>

        <div v-if="state.conversations?.length" class="space-y-3 pt-2">
          <div
            v-for="c in state.conversations"
            :key="c.id"
            class="p-4 rounded-xl bg-[#0B1221] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div class="space-y-1">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-xs font-medium text-[#C8A96A]">{{ c.author_name }}</span>
                <span
                  class="text-[11px] px-2 py-0.5 rounded-full"
                  :class="c.status === 'resolved' ? 'bg-emerald-950/60 text-emerald-300' : 'bg-amber-950/60 text-amber-300'"
                >
                  {{ c.status === 'resolved' ? 'Conversado 🌿' : 'Pendiente de hablar' }}
                </span>
              </div>
              <p class="text-sm font-medium text-[#F5F0E8]">{{ c.topic }}</p>
              <p class="text-xs text-[#B8B0A4]"><strong>Cómo me sentí:</strong> {{ c.how_i_felt }}</p>
              <p v-if="c.desired_agreement" class="text-xs text-[#B8B0A4]"><strong>Propuesta:</strong> {{ c.desired_agreement }}</p>
            </div>
            <button
              v-if="c.status === 'open'"
              @click="resolveConversation(c.id)"
              class="shrink-0 px-3.5 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs hover:bg-emerald-900/60"
            >
              Marcar conversado (+2 pts)
            </button>
          </div>
        </div>
      </section>

      <!-- Agreements -->
      <section class="p-6 rounded-2xl bg-[#111A2E] border border-white/5 space-y-4">
        <h3 class="font-display text-2xl text-[#F5F0E8]">Acuerdos de pareja</h3>
        <form @submit.prevent="proposeAgreement" class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <select v-model="agForm.category" class="px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm">
            <option>Comunicación</option>
            <option>Confianza</option>
            <option>Espacio personal</option>
            <option>Resolución de conflictos</option>
            <option>Tiempo de calidad</option>
            <option>Respeto</option>
          </select>
          <input v-model="agForm.title" required placeholder="Título del acuerdo" class="px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
          <input v-model="agForm.description" required placeholder="Descripción clara y mutua" class="px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
          <div class="md:col-span-3 flex items-center justify-between">
            <p v-if="agError" class="text-xs text-rose-300">{{ agError }}</p>
            <button class="ml-auto px-5 py-2 rounded-xl bg-[#C8A96A] text-[#0A0E17] text-sm font-medium">Proponer acuerdo</button>
          </div>
        </form>

        <div v-if="state.agreements?.length" class="space-y-3 pt-2">
          <div v-for="ag in state.agreements" :key="ag.id" class="p-4 rounded-xl bg-[#0B1221] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span class="text-[11px] text-[#C8A96A]">{{ ag.category }} · {{ ag.status }}</span>
              <p class="text-sm font-medium text-[#F5F0E8]">{{ ag.title }}</p>
              <p class="text-xs text-[#B8B0A4]">{{ ag.description }}</p>
            </div>
            <div v-if="ag.status === 'proposed'" class="flex gap-2">
              <button @click="respondAgreement(ag.id, true)" class="px-3 py-1.5 rounded-lg bg-emerald-950/60 text-emerald-300 text-xs">Aceptar</button>
              <button @click="respondAgreement(ag.id, false)" class="px-3 py-1.5 rounded-lg bg-rose-950/60 text-rose-300 text-xs">Rechazar</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Quality Time Activities (Module 18) -->
      <section class="p-6 rounded-2xl bg-[#111A2E] border border-white/5 space-y-4">
        <h3 class="font-display text-2xl text-[#F5F0E8]">Tiempo de calidad y conexión</h3>
        <form @submit.prevent="addActivity" class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <select v-model="actForm.category" class="px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm">
            <option>Conversaciones</option>
            <option>Salidas</option>
            <option>Tiempo sin dispositivos</option>
            <option>Música</option>
            <option>Actividades nuevas</option>
          </select>
          <input v-model="actForm.title" required placeholder="Ej. Caminar sin celulares al atardecer" class="px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-white/10 text-sm" />
          <button class="px-5 py-2 rounded-xl bg-[#6E1D33] hover:bg-[#8C2743] text-sm font-medium">Proponer plan</button>
        </form>
        <ul v-if="state.activities?.length" class="space-y-2">
          <li v-for="a in state.activities" :key="a.id" class="p-3.5 rounded-xl bg-[#0B1221] border border-white/5 flex justify-between text-sm">
            <span>{{ a.title }}</span>
            <span class="text-xs text-[#C8A96A]">{{ a.category }}</span>
          </li>
        </ul>
      </section>
    </template>

    <!-- Conflict Resolution Protocol (Module 17) -->
    <section class="p-6 rounded-2xl bg-[#0A0E17] border border-white/5 space-y-3">
      <h3 class="font-display text-2xl text-[#F5F0E8]">Protocolo de resolución de conflictos (10 pasos)</h3>
      <ol class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#B8B0A4] list-decimal list-inside">
        <li>Identificar que existe un conflicto.</li>
        <li>Acordar si es buen momento para conversar.</li>
        <li>Escuchar a cada participante sin interrumpir.</li>
        <li>Expresar cómo afectó la situación.</li>
        <li>Reconocer responsabilidades individuales.</li>
        <li>Diferenciar hechos de interpretaciones.</li>
        <li>Identificar necesidades reales.</li>
        <li>Proponer soluciones concretas.</li>
        <li>Acordar acciones voluntarias.</li>
        <li>Definir cuándo revisar el acuerdo.</li>
      </ol>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import api from '../api/client'
import { innerSwal, innerToast } from '../utils/alert'

const state = ref(null)
const agError = ref('')
const gardenNote = ref('')
const gardenFlash = ref('')
const dailyAnswer = ref('')
const particles = ref([])
let lastActionId = null
let pollTimer = null

const spaceForm = reactive({ name: 'Nuestro espacio', partner_email: '' })
const agForm = reactive({ category: 'Comunicación', title: '', description: '' })
const actForm = reactive({ category: 'Tiempo sin dispositivos', title: '' })
const convForm = reactive({ topic: '', how_i_felt: '', desired_agreement: '' })

const bouquetCatalog = [
  { name: 'Rosa borgoña', meaning: 'Confianza' },
  { name: 'Girasol dorado', meaning: 'Luz y escucha' },
  { name: 'Tulipán cálido', meaning: 'Paciencia y calma' },
  { name: 'Lavanda serena', meaning: 'Respeto y espacio' },
  { name: 'Orquídea nocturna', meaning: 'Conexión profunda' },
]

const flowersCompleted = computed(() => state.value?.garden?.flowers_completed || 0)
const currentFlowerPoints = computed(() => state.value?.garden?.current_flower_points || 0)
const nextFlower = computed(() => bouquetCatalog[flowersCompleted.value % bouquetCatalog.length])

const sharedStage = computed(() => {
  const pts = currentFlowerPoints.value
  if (pts >= 16) return 3
  if (pts >= 10) return 2
  if (pts >= 4) return 1
  return 0
})

function spawnParticles(type = 'water', label = '+2 Cuidado juntos ✨') {
  const symbolMap = { water: '💧', kindness: '🤍', sunlight: '☀️', memory: '✨' }
  const symbol = symbolMap[type] || '✨'
  gardenFlash.value = label
  particles.value = Array.from({ length: 7 }, (_, i) => ({
    id: Date.now() + i,
    symbol,
    x: 20 + Math.random() * 60,
    y: 45 + Math.random() * 30,
    delay: i * 110,
  }))
  setTimeout(() => {
    gardenFlash.value = ''
    particles.value = []
  }, 2400)
}

async function care(action_type, message) {
  const { data } = await api.post('/shared/garden', { action_type, message })
  const label = data.points_awarded > 0 ? '+2 Cuidado juntos ✨' : 'Guardado con cariño 🤍'
  spawnParticles(action_type, label)
  await load(true)
}

async function sendCustomNote() {
  if (!gardenNote.value.trim()) return
  const msg = gardenNote.value.trim()
  gardenNote.value = ''
  await care('memory', msg)
}

async function sendCalmPause() {
  const res = await innerSwal.fire({
    title: '¿Avisar que necesitas 20 min de calma?',
    text: 'Se enviará un aviso respetuoso a su muro compartido para pausar y volver a hablar tranquilos.',
    icon: 'info',
    showCancelButton: true,
    confirmButtonText: 'Enviar aviso con cariño',
    cancelButtonText: 'Cancelar',
    reverseButtons: true,
  })
  if (!res.isConfirmed) return
  await care('kindness', 'Necesito 20 min para calmarme y luego hablamos con todo mi cariño 🕊️🤍')
}

async function submitDailyAnswer() {
  if (!dailyAnswer.value.trim()) return
  await api.post('/shared/daily-question', { answer_text: dailyAnswer.value.trim() })
  dailyAnswer.value = ''
  innerToast('Respuesta del día guardada ✨')
  await load(true)
}

async function load(silent = false) {
  const { data } = await api.get('/shared')
  const newest = data.garden?.actions?.[0]
  if (newest && lastActionId !== null && newest.id !== lastActionId && !silent) {
    spawnParticles(newest.action_type, `${newest.user_name} cuidó el jardín ✨`)
  }
  if (newest) {
    lastActionId = newest.id
  }
  state.value = data
}

async function createSpace() {
  await api.post('/shared/space', spaceForm)
  spaceForm.partner_email = ''
  await load()
}

async function respondInv(id, accept) {
  await api.post(`/shared/invitations/${id}/respond`, { accept })
  await load()
}

async function leaveSpace() {
  const result = await innerSwal.fire({
    title: '¿Tomar un respiro del espacio?',
    text: 'No se borrarán tus flores, recuerdos, conversaciones ni acuerdos. Podrás volver cuando te sientas listo.',
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Sí, salir por ahora',
    cancelButtonText: 'Quedarme aquí',
    reverseButtons: true,
  })
  if (!result.isConfirmed) return
  await api.post('/shared/leave')
  innerToast('Has salido por ahora. Todo sigue guardado.', 'info')
  await load(true)
}

async function rejoinSpace(spaceId) {
  await api.post(`/shared/rejoin/${spaceId}`)
  innerToast('¡Bienvenido de vuelta a su espacio!', 'success')
  await load(true)
}

async function proposeAgreement() {
  agError.value = ''
  try {
    await api.post('/shared/agreements', agForm)
    agForm.title = ''
    agForm.description = ''
    await load()
  } catch (e) {
    agError.value = e.response?.data?.message || 'No se pudo proponer el acuerdo.'
  }
}

async function respondAgreement(id, accepted) {
  await api.post(`/shared/agreements/${id}/respond`, { accepted })
  await load()
}

async function addActivity() {
  await api.post('/shared/activities', actForm)
  actForm.title = ''
  await load()
}

async function addConversation() {
  await api.post('/shared/conversations', convForm)
  Object.assign(convForm, { topic: '', how_i_felt: '', desired_agreement: '' })
  await load(true)
}

async function resolveConversation(id) {
  await api.post(`/shared/conversations/${id}/resolve`, {})
  spawnParticles('sunlight', 'Diferencia resuelta +2 🌿')
  await load(true)
}

onMounted(() => {
  load()
  pollTimer = setInterval(() => load(false), 4000)
})

onUnmounted(() => {
  if (pollTimer) clearInterval(pollTimer)
})
</script>
