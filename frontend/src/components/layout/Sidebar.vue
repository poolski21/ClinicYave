<template>
  <nav class="sidebar">
    <!-- Logo & Titre -->
    <div class="sidebar-header">
      <div class="logo-icon">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="white" stroke-width="2.5">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12
            17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      </div>
      <div>
        <p class="logo-name">ClinicYave</p>
        <p class="logo-sub">Système médical</p>
      </div>
    </div>

    <!-- Navigation principale -->
    <div class="nav-section">
      <span class="nav-label">Navigation</span>
      <router-link to="/" class="nav-item">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2">
          <rect x="3" y="3" width="7" height="7" rx="1"/>
          <rect x="14" y="3" width="7" height="7" rx="1"/>
          <rect x="3" y="14" width="7" height="7" rx="1"/>
          <rect x="14" y="14" width="7" height="7" rx="1"/>
        </svg>
        <span>Dashboard</span>
      </router-link>
      <router-link to="/patients" class="nav-item">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
        <span>Patients</span>
      </router-link>
      <router-link to="/appointments" class="nav-item">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2">
          <rect x="3" y="4" width="18" height="18" rx="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        <span>Rendez-vous</span>
      </router-link>
    </div>

    <!-- Profil utilisateur -->
    <div class="sidebar-footer">
      <div class="user-card" @click="showDoctorProfile = true" style="cursor: pointer;">
        <div class="user-avatar">DR</div>
        <div class="user-info">
          <p class="user-name">Dr. Résidentiel</p>
          <p class="user-role">Médecin chef</p>
        </div>
      </div>
    </div>

    <!-- Modal Profil Docteur -->
    <div v-if="showDoctorProfile" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-2xl p-6 w-full max-w-lg mx-4">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-xl font-semibold text-slate-900">Profil du Docteur</h2>
          <button @click="showDoctorProfile = false" class="text-slate-400 hover:text-slate-600">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div class="space-y-6">
          <!-- Photo et informations de base -->
          <div class="flex items-center gap-4">
            <div class="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl">
              DR
            </div>
            <div>
              <h3 class="text-lg font-semibold text-slate-900">Dr. Résidentiel</h3>
              <p class="text-sm text-slate-600">Médecin chef</p>
              <p class="text-xs text-slate-500">ID: DR-2024-001</p>
            </div>
          </div>

          <!-- Informations détaillées -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-slate-50 rounded-lg p-4">
              <h4 class="font-medium text-slate-900 mb-2">Informations personnelles</h4>
              <div class="space-y-2 text-sm">
                <div class="flex justify-between">
                  <span class="text-slate-600">Nom complet:</span>
                  <span class="font-medium">Dr. Résidentiel Kouassi</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-600">Date de naissance:</span>
                  <span class="font-medium">15 mars 1985</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-600">Genre:</span>
                  <span class="font-medium">Masculin</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-600">Téléphone:</span>
                  <span class="font-medium">+225 01 02 03 04 05</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-600">Email:</span>
                  <span class="font-medium">dr.residentiel@clinicyave.ci</span>
                </div>
              </div>
            </div>

            <div class="bg-slate-50 rounded-lg p-4">
              <h4 class="font-medium text-slate-900 mb-2">Informations professionnelles</h4>
              <div class="space-y-2 text-sm">
                <div class="flex justify-between">
                  <span class="text-slate-600">Spécialité:</span>
                  <span class="font-medium">Médecine générale</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-600">Années d'expérience:</span>
                  <span class="font-medium">12 ans</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-600">Numéro de licence:</span>
                  <span class="font-medium">MED-CI-2024-001</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-600">Service:</span>
                  <span class="font-medium">Médecine générale</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-600">Statut:</span>
                  <span class="font-medium text-green-600">Actif</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Statistiques -->
          <div class="bg-blue-50 rounded-lg p-4">
            <h4 class="font-medium text-slate-900 mb-3">Statistiques du mois</h4>
            <div class="grid grid-cols-3 gap-4 text-center">
              <div>
                <p class="text-2xl font-bold text-blue-600">127</p>
                <p class="text-xs text-slate-600">Patients vus</p>
              </div>
              <div>
                <p class="text-2xl font-bold text-blue-600">89</p>
                <p class="text-xs text-slate-600">Consultations</p>
              </div>
              <div>
                <p class="text-2xl font-bold text-blue-600">15</p>
                <p class="text-xs text-slate-600">Urgences</p>
              </div>
            </div>
          </div>

          <!-- Adresse -->
          <div class="bg-slate-50 rounded-lg p-4">
            <h4 class="font-medium text-slate-900 mb-2">Adresse</h4>
            <p class="text-sm text-slate-700">
              Clinique Yave<br>
              Boulevard de la République<br>
              Abidjan, Côte d'Ivoire<br>
              BP 1234
            </p>
          </div>
        </div>
      </div>
    </div>

  </nav>
</template>

<style scoped>
.sidebar {
  width: 240px;
  height: 100vh;
  background: #0f172a;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* ── Header ── */
.sidebar-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 24px 20px 20px;
  border-bottom: 0.5px solid rgba(255, 255, 255, 0.08);
}

.logo-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.logo-name {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: #f1f5f9;
  letter-spacing: 0.02em;
}

.logo-sub {
  margin: 0;
  font-size: 11px;
  color: #64748b;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

/* ── Nav section ── */
.nav-section {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nav-label {
  display: block;
  margin: 4px 0 6px 8px;
  font-size: 10px;
  color: #475569;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-weight: 500;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 8px;
  text-decoration: none;
  color: #94a3b8;
  font-size: 14px;
  transition: background 0.15s, color 0.15s;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.06);
  color: #e2e8f0;
}

/* État actif géré automatiquement par router-link */
.nav-item.router-link-active {
  background: rgba(59, 130, 246, 0.15);
  color: #93c5fd;
}

/* ── Footer ── */
.sidebar-footer {
  margin-top: auto;
  padding: 16px 12px;
  border-top: 0.5px solid rgba(255, 255, 255, 0.06);
}

.user-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
}

.user-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: linear-gradient(135deg, #0ea5e9, #0284c7);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  color: white;
  flex-shrink: 0;
}

.user-name {
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  color: #e2e8f0;
}

.user-role {
  margin: 0;
  font-size: 11px;
  color: #64748b;
}
</style>

<script setup>
import { ref } from 'vue'

const showDoctorProfile = ref(false)
</script>