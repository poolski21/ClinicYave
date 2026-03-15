<template>
  <div class="bg-white rounded-2xl border border-slate-100 p-5 space-y-2 hover:shadow-md transition-shadow duration-200">
    <p class="text-xs font-medium text-slate-400 uppercase tracking-wide">{{ label }}</p>
    <p class="text-3xl font-semibold text-slate-800">{{ value }}</p>
    <p class="text-xs text-slate-400">{{ trend }}</p>
  </div>
</template>
<script setup>
defineProps({ label: String, value: [String, Number], trend: String, color: String, icon: String })
</script>
