<template>
  <div class="flex flex-col gap-1">
    <label v-if="label" class="text-xs font-medium text-slate-500">{{ label }}</label>
    <select v-if="type === 'select'" :value="modelValue" @change="$emit('update:modelValue', $event.target.value)" class="px-3 py-2 rounded-xl border border-slate-200 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-violet-300">
      <option value="">{{ placeholder }}</option>
      <option v-for="opt in options" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
    </select>
    <input v-else :type="type" :value="modelValue" :placeholder="placeholder" @input="$emit('update:modelValue', $event.target.value)" class="px-3 py-2 rounded-xl border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-300" />
  </div>
</template>
<script setup>
defineProps({ modelValue: String, type: { type: String, default: 'text' }, label: String, placeholder: String, options: Array, icon: String })
defineEmits(['update:modelValue'])
</script>
