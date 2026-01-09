<template>
  <div class="flex justify-between items-center mb-6">
    <h1 class="text-2xl font-bold text-slate-800">{{ title }}</h1>
    <div class="flex items-center gap-3">
      <slot name="actions" />
      <AppButton v-if="addLink" :to="addLink" variant="primary">
        <template #icon-left>
          <svg
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 4v16m8-8H4"
            />
          </svg>
        </template>
        {{ addLabel || "Add New" }}
      </AppButton>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  addLink: {
    type: String,
    default: null,
  },
  addLabel: {
    type: String,
    default: "Add New",
  },
});
</script>
