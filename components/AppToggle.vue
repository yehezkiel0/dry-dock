<template>
  <label class="relative inline-flex items-center cursor-pointer">
    <input
      type="checkbox"
      :checked="modelValue"
      class="sr-only peer"
      @change="$emit('update:modelValue', $event.target.checked)"
    />
    <div
      :class="[
        'relative rounded-full peer transition-colors duration-200',
        'peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100',
        `after:content-[''] after:absolute after:bg-white after:rounded-full`,
        'after:transition-all after:duration-200 after:shadow-sm',
        sizeClasses,
        modelValue ? 'bg-blue-500 after:translate-x-full' : 'bg-slate-300',
      ]"
    ></div>
    <span v-if="label" class="ml-3 text-sm font-medium text-slate-700">
      {{ label }}
    </span>
  </label>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  label: {
    type: String,
    default: "",
  },
  size: {
    type: String,
    default: "md",
  },
});

defineEmits(["update:modelValue"]);

const sizeClasses = computed(() => {
  const sizes = {
    sm: "w-9 h-5 after:h-4 after:w-4 after:top-0.5 after:left-[2px]",
    md: "w-11 h-6 after:h-5 after:w-5 after:top-0.5 after:left-[2px]",
    lg: "w-14 h-7 after:h-6 after:w-6 after:top-0.5 after:left-[2px]",
  };
  return sizes[props.size] || sizes.md;
});
</script>
