<template>
  <button :disabled="disabled" :class="['px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed', variants[variant]]" @click="$emit('click')">
    {{ label }}
  </button>
</template>
<script setup>
defineProps({ label: String, variant: { type: String, default: 'primary' }, disabled: Boolean })
defineEmits(['click'])
const variants = {
  primary: 'bg-violet-600 text-white hover:bg-violet-700 active:scale-95',
  secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50',
  danger: 'bg-red-500 text-white hover:bg-red-600'
}
</script>
