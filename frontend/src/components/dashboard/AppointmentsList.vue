<template>
  <div class="space-y-2">
    <template v-if="appointments?.length">
      <div v-for="rdv in appointments" :key="rdv.id" class="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
        <div class="w-2 h-2 rounded-full bg-violet-400 flex-shrink-0"></div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-slate-800 truncate">{{ rdv.patient }}</p>
          <p class="text-xs text-slate-400">{{ rdv.heure }} · {{ rdv.motif }}</p>
        </div>
        <span class="text-xs px-2 py-0.5 rounded-full bg-violet-50 text-violet-600">{{ rdv.statut }}</span>
      </div>
    </template>
    <p v-else class="text-sm text-slate-400 text-center py-6">Aucun rendez-vous</p>
  </div>
</template>
<script setup>
defineProps({ appointments: Array })
</script>
