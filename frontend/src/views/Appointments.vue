<template>
  <div class="p-6 space-y-5">

    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold text-slate-900">Rendez-vous</h1>
      <BaseButton
        label="+ Nouveau RDV"
        variant="primary"
        @click="showModal = true"
      />
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">

      <!-- Calendrier -->
      <div class="xl:col-span-2 bg-white rounded-2xl border border-slate-100 p-5">
        <div class="flex items-center justify-between mb-5">
          <button @click="prevWeek"
            class="p-2 rounded-lg text-slate-400 hover:bg-slate-100
                   hover:text-violet-600 transition-colors duration-150">
            ‹
          </button>
          <h3 class="font-semibold text-slate-800">Semaine du {{ weekStart }}</h3>
          <button @click="nextWeek"
            class="p-2 rounded-lg text-slate-400 hover:bg-slate-100
                   hover:text-violet-600 transition-colors duration-150">
            ›
          </button>
        </div>

        <!-- Jours -->
        <div class="grid grid-cols-5 gap-2">
          <div
            v-for="day in weekDays"
            :key="day.date"
            @click="selectedDay = day.date"
            :class="[
              'rounded-xl p-3 cursor-pointer transition-all duration-150',
              selectedDay === day.date
                ? 'bg-violet-600 text-white shadow-md shadow-violet-200'
                : 'bg-slate-50 hover:bg-violet-50 hover:text-violet-700'
            ]"
          >
            <p class="text-xs font-medium opacity-70 mb-1">{{ day.label }}</p>
            <p class="text-lg font-semibold">{{ day.num }}</p>
            <div class="flex gap-0.5 mt-2 flex-wrap">
              <span
                v-for="(rdv, i) in day.rdvs.slice(0, 3)"
                :key="i"
                class="w-1.5 h-1.5 rounded-full"
                :class="selectedDay === day.date ? 'bg-white/60' : 'bg-violet-400'"
              />
            </div>
          </div>
        </div>

        <!-- Créneaux -->
        <div class="mt-6 space-y-2">
          <div
            v-for="slot in daySlots"
            :key="slot.time"
            class="flex items-center gap-4 p-3 rounded-xl transition-all duration-150"
            :class="slot.rdv
              ? 'bg-violet-50 border border-violet-100 hover:border-violet-300'
              : 'hover:bg-slate-50'"
          >
            <span class="text-xs text-slate-400 font-mono w-10 flex-shrink-0">
              {{ slot.time }}
            </span>
            <div v-if="slot.rdv" class="flex-1 flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-violet-800">{{ slot.rdv.patient }}</p>
                <p class="text-xs text-violet-400">{{ slot.rdv.motif }}</p>
              </div>
              <span :class="[
                'text-xs px-2 py-0.5 rounded-full font-medium',
                slot.rdv.statut === 'confirmé'  ? 'bg-emerald-50 text-emerald-600' :
                slot.rdv.statut === 'en attente' ? 'bg-amber-50 text-amber-600'    :
                                                   'bg-red-50 text-red-500'
              ]">
                {{ slot.rdv.statut }}
              </span>
            </div>
            <div v-else class="flex-1">
              <span class="text-xs text-slate-300">Disponible</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Liste RDV du jour -->
      <div class="bg-white rounded-2xl border border-slate-100 p-5 space-y-4">
        <h3 class="font-semibold text-slate-800">
          {{ selectedDay || "Aujourd'hui" }}
        </h3>
        <AppointmentsList :appointments="selectedDayAppointments" />
      </div>
    </div>

    <!-- Modal nouveau RDV -->
    <Teleport to="body">
      <div
        v-if="showModal"
        class="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center
               justify-center z-50 p-4"
        @click.self="showModal = false"
      >
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 space-y-4">
          <h3 class="text-lg font-semibold text-slate-800">Nouveau rendez-vous</h3>
          <BaseInput v-model="form.patient" placeholder="Nom du patient" />
          <BaseInput v-model="form.date"   type="date"   label="Date" />
          <BaseInput v-model="form.heure"  type="time"   label="Heure" />
          <BaseInput
            v-model="form.motif"
            type="select"
            :options="motifOptions"
            placeholder="Motif de consultation"
          />
          <div class="flex gap-3 pt-2">
            <BaseButton label="Annuler"   variant="secondary" class="flex-1" @click="showModal = false" />
            <BaseButton label="Confirmer" variant="primary"   class="flex-1" @click="saveAppointment" />
          </div>
        </div>
      </div>
    </Teleport>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import BaseButton       from '@/components/common/BaseButton.vue'
import BaseInput        from '@/components/common/BaseInput.vue'
import AppointmentsList from '@/components/dashboard/AppointmentsList.vue'

const showModal  = ref(false)
const selectedDay = ref(null)
const weekOffset  = ref(0)

const form = ref({ patient: '', date: '', heure: '', motif: '' })
const motifOptions = [
  { value: 'consultation', label: 'Consultation générale' },
  { value: 'suivi',        label: 'Suivi traitement' },
  { value: 'urgence',      label: 'Urgence' },
  { value: 'bilan',        label: 'Bilan sanguin' },
]

const weekStart = computed(() => {
  const d = new Date()
  d.setDate(d.getDate() + weekOffset.value * 7 - d.getDay() + 1)
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
})

const weekDays = ref([
  { label: 'Lun', num: '10', date: '2026-03-10', rdvs: [{}, {}] },
  { label: 'Mar', num: '11', date: '2026-03-11', rdvs: [{}] },
  { label: 'Mer', num: '12', date: '2026-03-12', rdvs: [{}, {}, {}] },
  { label: 'Jeu', num: '13', date: '2026-03-13', rdvs: [] },
  { label: 'Ven', num: '14', date: '2026-03-14', rdvs: [{}] },
])

const daySlots = ref([
  { time: '08:00', rdv: { patient: 'A. Koné',    motif: 'Consultation', statut: 'confirmé'   } },
  { time: '08:30', rdv: null },
  { time: '09:00', rdv: { patient: 'M. Traoré',  motif: 'Suivi TA',     statut: 'en attente' } },
  { time: '09:30', rdv: null },
  { time: '10:00', rdv: { patient: 'F. Diallo',  motif: 'Bilan',        statut: 'confirmé'   } },
  { time: '10:30', rdv: null },
])

const selectedDayAppointments = ref([])
const prevWeek       = () => weekOffset.value--
const nextWeek       = () => weekOffset.value++
const saveAppointment = () => { showModal.value = false }
</script>