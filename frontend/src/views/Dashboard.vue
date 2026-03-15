<template>
  <div class="p-6 space-y-6">

    <AlertBanner
      v-if="urgences.length"
      type="warning"
      :message="`${urgences.length} patient(s) en attente urgente`"
    />

    <section>
      <h2 class="text-sm font-medium text-slate-400 uppercase tracking-widest mb-4">
        Aujourd'hui
      </h2>
      <div class="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Patients vus"  :value="stats.patientsSeen"  trend="+3 vs hier" color="violet" />
        <StatCard label="Rendez-vous"   :value="stats.appointments"  trend="2 restants" color="sky" @click="router.push('/appointments')" class="cursor-pointer" />
        <StatCard label="Consultations" :value="stats.consultations" trend="+12%"       color="emerald" @click="router.push('/patients?filter=consultations')" class="cursor-pointer" />
        <StatCard label="Urgences"      :value="stats.emergencies"   trend="Actives"    color="red" @click="router.push('/patients?filter=urgences')" class="cursor-pointer" />
      </div>
    </section>

    <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div class="xl:col-span-2 bg-white rounded-2xl border border-slate-100 p-5">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-semibold text-slate-800">Rendez-vous du jour</h3>
          <RouterLink to="/appointments"
            class="text-xs text-violet-600 hover:text-violet-700 font-medium transition-colors">
            Voir tout →
          </RouterLink>
        </div>
        <AppointmentsList :appointments="todayAppointments" />
      </div>

      <div class="bg-white rounded-2xl border border-slate-100 p-5">
        <h3 class="font-semibold text-slate-800 mb-4">Patients récents</h3>
        <div class="space-y-3">
          <PatientCard
            v-for="patient in recentPatients"
            :key="patient.id"
            :patient="patient"
            compact
            @click="goToPatient(patient.id)"
          />
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AlertBanner    from '@/components/common/AlertBanner.vue'
import StatCard       from '@/components/dashboard/StatCard.vue'
import AppointmentsList from '@/components/dashboard/AppointmentsList.vue'
import PatientCard    from '@/components/patient/PatientCard.vue'

const router = useRouter()
const stats = ref({ patientsSeen: 14, appointments: 8, consultations: 11, emergencies: 2 })
const urgences = ref([{ id: 1 }])
const todayAppointments = ref([])
const recentPatients = ref([])
const goToPatient = (id) => router.push(`/patients/${id}`)
</script>