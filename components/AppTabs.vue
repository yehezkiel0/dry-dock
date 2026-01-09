<template>
  <div class="flex gap-2">
    <button
      v-for="tab in tabs"
      :key="tab.value"
      :class="[
        'px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200',
        modelValue === tab.value
          ? 'bg-blue-500 text-white shadow-sm'
          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50',
      ]"
      @click="$emit('update:modelValue', tab.value)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  tabs: {
    type: Array,
    required: true,
  },
  modelValue: {
    type: String,
    required: true,
  },
});

defineEmits(["update:modelValue"]);
</script>
