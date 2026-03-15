<template>
  <div class="bg-white rounded-2xl border border-slate-100 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer" @click="$emit('click')">
    <div class="flex items-center gap-3">
      <div class="w-10 h-10 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center font-semibold text-sm flex-shrink-0">{{ initials }}</div>
      <div class="flex-1 min-w-0">
        <p class="text-sm font-semibold text-slate-800 truncate">{{ patient?.nom }}</p>
        <p class="text-xs text-slate-400">{{ patient?.age }} ans · {{ patient?.service }}</p>
      </div>
      <span :class="['text-xs px-2 py-0.5 rounded-full font-medium', badgeColor[patient?.statut] ?? 'bg-slate-100 text-slate-500']">{{ patient?.statut }}</span>
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue'
const props = defineProps({ patient: Object, compact: Boolean })
defineEmits(['click'])
const initials = computed(() => props.patient?.nom?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() ?? '?')
const badgeColor = { actif: 'bg-emerald-50 text-emerald-600', sorti: 'bg-slate-100 text-slate-500', urgence: 'bg-red-50 text-red-600' }
</script>
