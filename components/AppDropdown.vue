<template>
  <div class="relative">
    <button
      @click="isOpen = !isOpen"
      class="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors flex items-center gap-2"
    >
      <span>{{ selectedLabel || placeholder }}</span>
      <svg
        class="h-4 w-4 transition-transform"
        :class="{ 'rotate-180': isOpen }"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M19 9l-7 7-7-7"
        />
      </svg>
    </button>

    <div
      v-if="isOpen"
      class="absolute top-12 left-0 bg-white border border-slate-100 shadow-lg rounded-lg w-48 py-1 z-10"
    >
      <button
        v-if="clearable"
        @click="select(null)"
        class="block w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
      >
        {{ clearLabel }}
      </button>
      <button
        v-for="option in options"
        :key="option.value"
        @click="select(option.value)"
        class="block w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
        :class="{ 'bg-blue-50 text-blue-600': modelValue === option.value }"
      >
        {{ option.label }}
      </button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: [String, Number, null],
    default: null,
  },
  options: {
    type: Array,
    required: true,
  },
  placeholder: {
    type: String,
    default: "Select...",
  },
  clearable: {
    type: Boolean,
    default: true,
  },
  clearLabel: {
    type: String,
    default: "All",
  },
});

const emit = defineEmits(["update:modelValue"]);

const isOpen = ref(false);

const selectedLabel = computed(() => {
  const option = props.options.find((o) => o.value === props.modelValue);
  return option?.label || null;
});

const select = (value) => {
  emit("update:modelValue", value);
  isOpen.value = false;
};

// Close on click outside
onMounted(() => {
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".relative")) {
      isOpen.value = false;
    }
  });
});
</script>
