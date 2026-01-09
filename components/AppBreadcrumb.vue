<template>
  <nav
    class="flex text-sm font-medium text-slate-500 mb-6"
    aria-label="Breadcrumb"
  >
    <ol class="flex items-center space-x-2">
      <li v-for="(item, index) in items" :key="index" class="flex items-center">
        <div v-if="index > 0" class="flex items-center">
          <svg
            class="w-4 h-4 text-slate-300 mx-2"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fill-rule="evenodd"
              d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
              clip-rule="evenodd"
            />
          </svg>
        </div>
        <NuxtLink
          v-if="item.to"
          :to="item.to"
          class="hover:text-blue-600 transition-colors"
          :class="{
            'text-slate-800 font-semibold pointer-events-none':
              index === items.length - 1,
          }"
        >
          {{ item.label }}
        </NuxtLink>
        <span v-else class="text-slate-800 font-semibold">{{
          item.label
        }}</span>
      </li>
    </ol>
  </nav>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    required: true,
    default: () => [],
  },
});
</script>
