<template>
  <AppLayout>
    <div class="p-6 space-y-5">

      <!-- En-tête page -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-semibold text-slate-900">Patients</h1>
          <p class="text-sm text-slate-400 mt-0.5">{{ totalPatients }} patients enregistrés</p>
        </div>
        <BaseButton
          label="+ Nouveau patient"
          variant="primary"
          @click="openNewPatientModal"
        />
      </div>

      <!-- Filtres & recherche -->
      <div class="bg-white rounded-2xl border border-slate-100 p-4">
        <div class="flex flex-col sm:flex-row gap-3">
          <BaseInput
            v-model="search"
            placeholder="Rechercher par nom, ID…"
            icon="search"
            class="flex-1"
          />
          <BaseInput
            v-model="filterStatut"
            type="select"
            :options="statutOptions"
            placeholder="Statut"
            class="w-full sm:w-40"
          />
          <BaseInput
            v-model="filterService"
            type="select"
            :options="serviceOptions"
            placeholder="Service"
            class="w-full sm:w-44"
          />
        </div>
      </div>

      <!-- Bascule grille / liste -->
      <div class="flex items-center justify-between">
        <p class="text-sm text-slate-500">{{ filteredPatients.length }} résultat(s)</p>
        <div class="flex gap-1 bg-slate-100 p-1 rounded-lg">
          <button
            v-for="mode in ['grid', 'list']"
            :key="mode"
            @click="viewMode = mode"
            :class="[
              'px-3 py-1 rounded-md text-xs font-medium transition-all duration-150',
              viewMode === mode
                ? 'bg-white text-violet-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            ]"
          >
            {{ mode === 'grid' ? '⊞ Grille' : '☰ Liste' }}
          </button>
        </div>
      </div>

      <!-- Grille patients -->
      <div
        :class="[
          'gap-4',
          viewMode === 'grid'
            ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
            : 'flex flex-col'
        ]"
      >
        <PatientCard
          v-for="patient in paginatedPatients"
          :key="patient.id"
          :patient="patient"
          :compact="viewMode === 'list'"
          class="cursor-pointer hover:shadow-md hover:-translate-y-0.5
                 transition-all duration-200"
          @click="$router.push(`/patients/${patient.id}`)"
        />
      </div>

      <!-- Pagination -->
      <div class="flex items-center justify-center gap-2 pt-2">
        <BaseButton
          label="← Préc."
          variant="secondary"
          :disabled="currentPage === 1"
          @click="currentPage--"
        />
        <span class="text-sm text-slate-500 px-3">
          Page {{ currentPage }} / {{ totalPages }}
        </span>
        <BaseButton
          label="Suiv. →"
          variant="secondary"
          :disabled="currentPage === totalPages"
          @click="currentPage++"
        />
      </div>

    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed } from 'vue'
import AppLayout from '@/components/layout/AppLayout.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseInput from '@/components/common/BaseInput.vue'
import PatientCard from '@/components/patient/PatientCard.vue'

const search = ref('')
const filterStatut = ref('')
const filterService = ref('')
const viewMode = ref('grid')
const currentPage = ref(1)
const perPage = 9

const patients = ref([]) // à alimenter depuis votre store/API
const totalPatients = computed(() => patients.value.length)

const statutOptions = [
  { value: 'actif', label: 'Actif' },
  { value: 'sorti', label: 'Sorti' },
  { value: 'urgence', label: 'Urgence' },
]
const serviceOptions = [
  { value: 'cardio', label: 'Cardiologie' },
  { value: 'pediatrie', label: 'Pédiatrie' },
  { value: 'chirurgie', label: 'Chirurgie' },
]

const filteredPatients = computed(() =>
  patients.value.filter(p => {
    const q = search.value.toLowerCase()
    return (
      (!q || p.nom.toLowerCase().includes(q) || p.id.includes(q)) &&
      (!filterStatut.value || p.statut === filterStatut.value) &&
      (!filterService.value || p.service === filterService.value)
    )
  })
)

const totalPages = computed(() => Math.ceil(filteredPatients.value.length / perPage))
const paginatedPatients = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return filteredPatients.value.slice(start, start + perPage)
})

const openNewPatientModal = () => { /* ouvrir modal */ }
</script>