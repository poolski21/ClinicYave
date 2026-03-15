<template>
  <div :class="['flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium border', colors[type]]">
    <span>{{ icons[type] }}</span>
    <span>{{ message }}</span>
  </div>
</template>
<script setup>
defineProps({ type: { type: String, default: 'info' }, message: String })
const colors = {
  info: 'bg-sky-50 text-sky-700 border-sky-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  error: 'bg-red-50 text-red-700 border-red-200',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200'
}
const icons = { info: 'ℹ️', warning: '⚠️', error: '🚨', success: '✅' }
</script>
