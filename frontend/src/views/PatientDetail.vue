<template>
  <div class="p-6 space-y-6">

    <!-- Bouton retour -->
    <button @click="$router.back()"
      class="flex items-center gap-2 text-sm text-slate-500 hover:text-violet-600
             transition-colors duration-150">
      ← Retour aux patients
    </button>

    <!-- En-tête patient -->
    <div class="bg-white rounded-2xl border border-slate-100 p-6">
      <div class="flex items-center gap-5">
        <div class="w-16 h-16 rounded-full bg-violet-100 text-violet-700
                    flex items-center justify-center text-xl font-bold flex-shrink-0">
          {{ initials }}
        </div>
        <div class="flex-1">
          <h1 class="text-2xl font-semibold text-slate-900">{{ patient.nom }}</h1>
          <p class="text-sm text-slate-400 mt-1">
            {{ patient.age }} ans · {{ patient.service }} · ID #{{ patient.id }}
          </p>
        </div>
        <span :class="[
          'px-3 py-1 rounded-full text-sm font-medium',
          patient.statut === 'actif'   ? 'bg-emerald-50 text-emerald-600' :
          patient.statut === 'urgence' ? 'bg-red-50 text-red-600' :
                                         'bg-slate-100 text-slate-500'
        ]">{{ patient.statut }}</span>
      </div>
    </div>

    <!-- Onglets -->
    <div class="flex gap-1 border-b border-slate-200">
      <button
        v-for="tab in tabs" :key="tab.id"
        @click="activeTab = tab.id"
        :class="[
          'px-4 py-2.5 text-sm font-medium transition-all duration-150 border-b-2 -mb-px',
          activeTab === tab.id
            ? 'border-violet-600 text-violet-700'
            : 'border-transparent text-slate-500 hover:text-slate-700'
        ]"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Onglet Consultation -->
    <div v-if="activeTab === 'consultation'"
         class="grid grid-cols-1 xl:grid-cols-2 gap-6">

      <!-- Signes vitaux -->
      <div class="bg-white rounded-2xl border border-slate-100 p-5">
        <h3 class="font-semibold text-slate-800 mb-4">Signes vitaux</h3>
        <div class="grid grid-cols-2 gap-3">
          <div v-for="vital in vitals" :key="vital.label"
               class="bg-slate-50 rounded-xl p-3">
            <p class="text-xs text-slate-400 mb-1">{{ vital.label }}</p>
            <p class="text-lg font-semibold" :class="vital.color">{{ vital.value }}</p>
            <p class="text-xs text-slate-400">{{ vital.unit }}</p>
          </div>
        </div>
      </div>

      <!-- Notes de consultation -->
      <div class="bg-white rounded-2xl border border-slate-100 p-5">
        <h3 class="font-semibold text-slate-800 mb-4">Consultation</h3>
        <div class="space-y-3">
          <div>
            <label class="text-xs font-medium text-slate-500">Diagnostic</label>
            <textarea v-model="form.diagnostic" rows="3"
              placeholder="Entrer le diagnostic…"
              class="mt-1 w-full px-3 py-2 text-sm border border-slate-200 rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-violet-300 resize-none">
            </textarea>
          </div>
          <div>
            <label class="text-xs font-medium text-slate-500">Ordonnance</label>
            <textarea v-model="form.ordonnance" rows="3"
              placeholder="Médicaments prescrits…"
              class="mt-1 w-full px-3 py-2 text-sm border border-slate-200 rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-violet-300 resize-none">
            </textarea>
          </div>
          <button @click="saveConsultation"
            class="w-full py-2 bg-violet-600 text-white text-sm font-medium
                   rounded-xl hover:bg-violet-700 transition-colors">
            Enregistrer la consultation
          </button>
        </div>
      </div>
    </div>

    <!-- Onglet Historique -->
    <div v-if="activeTab === 'historique'" class="space-y-3">
      <div v-for="record in patient.history" :key="record.id"
           class="bg-white rounded-xl border border-slate-100 p-4
                  hover:border-violet-200 hover:shadow-sm transition-all duration-150">
        <div class="flex items-start justify-between">
          <div>
            <p class="text-sm font-medium text-slate-800">{{ record.diagnostic }}</p>
            <p class="text-xs text-slate-400 mt-1">{{ record.date }} · Dr. {{ record.medecin }}</p>
          </div>
          <span class="text-xs px-2 py-0.5 rounded-full bg-violet-50 text-violet-600">
            {{ record.type }}
          </span>
        </div>
      </div>
      <p v-if="!patient.history?.length"
         class="text-center py-12 text-sm text-slate-400">
        Aucun historique disponible
      </p>
    </div>

    <!-- Onglet Imagerie -->
    <div v-if="activeTab === 'imagerie'"
         class="text-center py-16 text-slate-400">
      <p class="text-4xl mb-3">🩻</p>
      <p class="text-sm">Aucune imagerie disponible</p>
      <button class="mt-4 px-4 py-2 border border-slate-200 text-sm text-slate-600
                     rounded-xl hover:bg-slate-50 transition-colors">
        + Ajouter un scan
      </button>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const activeTab = ref('consultation')

const tabs = [
  { id: 'consultation', label: '📋 Consultation' },
  { id: 'historique',   label: '📁 Historique'   },
  { id: 'imagerie',     label: '🩻 Imagerie'      },
]

// Données de démo — à remplacer par un appel API
const patient = ref({
  id:      route.params.id,
  nom:     'Mariam Traoré',
  age:     28,
  service: 'Pédiatrie',
  statut:  'urgence',
  history: [
    { id: 1, diagnostic: 'Grippe saisonnière', date: '12/01/2026', medecin: 'Koné', type: 'consultation' },
    { id: 2, diagnostic: 'Contrôle tension',   date: '03/02/2026', medecin: 'Bah',  type: 'suivi'        },
  ]
})

const initials = computed(() =>
  patient.value.nom.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
)

const vitals = ref([
  { label: 'Tension artérielle', value: '120/80', unit: 'mmHg',  color: 'text-emerald-600' },
  { label: 'Fréquence cardiaque', value: '98',    unit: 'bpm',   color: 'text-amber-500'   },
  { label: 'Température',         value: '38.5',  unit: '°C',    color: 'text-red-500'      },
  { label: 'SpO2',                value: '97',    unit: '%',     color: 'text-sky-600'      },
])

const form = ref({ diagnostic: '', ordonnance: '' })
const saveConsultation = () => {
  alert('Consultation enregistrée !')
}
</script>