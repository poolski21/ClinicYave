import { createRouter, createWebHistory } from 'vue-router'
import Dashboard     from '../views/Dashboard.vue'
import Patients      from '../views/Patients.vue'
import Appointments  from '../views/Appointments.vue'
import PatientDetail from '../views/PatientDetail.vue'

const routes = [
  { path: '/',              component: Dashboard },
  { path: '/patients',      component: Patients },
  { path: '/appointments',  component: Appointments },
  { path: '/patients/:id',  component: PatientDetail },  // ← ajouter
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router