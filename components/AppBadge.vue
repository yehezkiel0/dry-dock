<template>
  <span
    :class="[
      'inline-flex items-center font-bold uppercase tracking-wider rounded-full',
      sizeClasses,
      variantClasses,
    ]"
  >
    <slot />
  </span>
</template>

<script setup>
const props = defineProps({
  variant: {
    type: String,
    default: "primary",
  },
  size: {
    type: String,
    default: "sm",
  },
});

const sizeClasses = computed(() => {
  const sizes = {
    xs: "px-2 py-0.5 text-[10px]",
    sm: "px-3 py-1 text-xs",
    md: "px-4 py-1.5 text-sm",
  };
  return sizes[props.size] || sizes.sm;
});

const variantClasses = computed(() => {
  const variants = {
    primary: "bg-blue-50 text-blue-700",
    success: "bg-green-50 text-green-700",
    warning: "bg-amber-50 text-amber-700",
    danger: "bg-red-50 text-red-700",
    info: "bg-cyan-50 text-cyan-700",
    neutral: "bg-slate-100 text-slate-600",
  };
  return variants[props.variant] || variants.primary;
});
</script>
