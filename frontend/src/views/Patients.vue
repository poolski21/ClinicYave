<template>
  <div class="p-6 space-y-5">

    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-semibold text-slate-900">{{ pageTitle }}</h1>
        <p class="text-sm text-slate-400 mt-0.5">{{ filteredPatients.length }} patients</p>
      </div>
      <button @click="showNewPatientModal = true" class="px-4 py-2 bg-violet-600 text-white text-sm font-medium
                     rounded-xl hover:bg-violet-700 transition-colors">
        + Nouveau patient
      </button>
    </div>

    <!-- Recherche -->
    <div class="bg-white rounded-2xl border border-slate-100 p-4">
      <input
        v-model="search"
        type="text"
        placeholder="Rechercher par nom, ID…"
        class="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl
               focus:outline-none focus:ring-2 focus:ring-violet-300"
      />
    </div>

    <!-- Liste patients -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
      <div
        v-for="patient in filteredPatients"
        :key="patient.id"
        @click="$router.push(`/patients/${patient.id}`)"
        class="bg-white rounded-2xl border border-slate-100 p-4 cursor-pointer
               hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
      >
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-violet-100 text-violet-700
                      flex items-center justify-center font-semibold text-sm flex-shrink-0">
            {{ patient.nom.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase() }}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-slate-800 truncate">{{ patient.nom }}</p>
            <p class="text-xs text-slate-400">{{ patient.age }} ans · {{ patient.service }}</p>
          </div>
          <span :class="[
            'text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0',
            patient.statut === 'actif'   ? 'bg-emerald-50 text-emerald-600' :
            patient.statut === 'urgence' ? 'bg-red-50 text-red-600' :
                                           'bg-slate-100 text-slate-500'
          ]">{{ patient.statut }}</span>
        </div>
      </div>

      <div v-if="filteredPatients.length === 0"
           class="col-span-full text-center py-16 text-slate-400">
        <p class="text-4xl mb-3">🔍</p>
        <p class="text-sm">Aucun patient trouvé</p>
      </div>
    </div>

    <!-- Modal Nouveau Patient -->
    <div v-if="showNewPatientModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
        <h2 class="text-xl font-semibold text-slate-900 mb-4">Nouveau Patient</h2>
        <form @submit.prevent="addPatient" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Nom complet</label>
            <input
              v-model="newPatient.nom"
              type="text"
              required
              class="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-300"
              placeholder="Ex: Jean Dupont"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Âge</label>
            <input
              v-model.number="newPatient.age"
              type="number"
              required
              min="0"
              class="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-300"
              placeholder="Ex: 30"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Service</label>
            <select
              v-model="newPatient.service"
              required
              class="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-300"
            >
              <option value="">Sélectionner un service</option>
              <option value="Cardiologie">Cardiologie</option>
              <option value="Pédiatrie">Pédiatrie</option>
              <option value="Chirurgie">Chirurgie</option>
              <option value="Médecine générale">Médecine générale</option>
            </select>
          </div>
          <div class="flex gap-3 pt-4">
            <button
              type="button"
              @click="showNewPatientModal = false"
              class="flex-1 px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              class="flex-1 px-4 py-2 text-sm font-medium text-white bg-violet-600 rounded-xl hover:bg-violet-700 transition-colors"
            >
              Ajouter
            </button>
          </div>
        </form>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const search = ref('')
const showNewPatientModal = ref(false)
const newPatient = ref({
  nom: '',
  age: '',
  service: ''
})

const patients = ref([
  { id: 1, nom: 'Amadou Koné',    age: 34, service: 'Cardiologie', statut: 'actif'   },
  { id: 2, nom: 'Mariam Traoré',  age: 28, service: 'Pédiatrie',   statut: 'urgence' },
  { id: 3, nom: 'Fatou Diallo',   age: 52, service: 'Chirurgie',   statut: 'actif'   },
  { id: 4, nom: 'Ibrahim Touré',  age: 45, service: 'Cardiologie', statut: 'sorti'   },
  { id: 5, nom: 'Aïssatou Bah',   age: 31, service: 'Pédiatrie',   statut: 'actif'   },
  { id: 6, nom: 'Moussa Coulibaly', age: 60, service: 'Chirurgie', statut: 'actif'   },
])

const filteredPatients = computed(() => {
  let filtered = patients.value.filter(p =>
    p.nom.toLowerCase().includes(search.value.toLowerCase())
  )

  const filter = route.query.filter
  if (filter === 'urgences') {
    filtered = filtered.filter(p => p.statut === 'urgence')
  } else if (filter === 'consultations') {
    filtered = filtered.filter(p => p.statut === 'actif')
  }

  return filtered
})

const pageTitle = computed(() => {
  const filter = route.query.filter
  if (filter === 'urgences') return 'Urgences'
  if (filter === 'consultations') return 'Consultations'
  return 'Patients'
})

const addPatient = () => {
  const patient = {
    id: patients.value.length + 1,
    nom: newPatient.value.nom,
    age: newPatient.value.age,
    service: newPatient.value.service,
    statut: 'actif'
  }
  patients.value.push(patient)
  newPatient.value = { nom: '', age: '', service: '' }
  showNewPatientModal.value = false
}
</script>