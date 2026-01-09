<template>
  <div class="overflow-x-auto">
    <table class="w-full text-sm">
      <thead>
        <tr class="border-b border-slate-200">
          <th
            v-for="column in columns"
            :key="column.key"
            :class="[
              'px-4 py-3 text-left text-xs font-bold text-blue-500 uppercase tracking-wider',
              column.class,
            ]"
            :style="column.width ? { width: column.width } : {}"
          >
            {{ column.label }}
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100">
        <tr
          v-for="(row, index) in data"
          :key="row.id || index"
          class="hover:bg-slate-50 transition-colors"
        >
          <td
            v-for="column in columns"
            :key="column.key"
            :class="['px-4 py-3', column.cellClass]"
          >
            <slot :name="`cell-${column.key}`" :row="row" :index="index">
              <template v-if="column.type === 'checkbox'">
                <input
                  type="checkbox"
                  :checked="row[column.key]"
                  class="w-4 h-4 text-blue-500 bg-slate-100 border-slate-300 rounded focus:ring-blue-400"
                  @change="
                    $emit('cell-change', {
                      row,
                      column,
                      value: $event.target.checked,
                    })
                  "
                />
              </template>
              <template v-else-if="column.type === 'link'">
                <NuxtLink
                  :to="column.to ? column.to(row) : '#'"
                  class="text-blue-500 hover:text-blue-700 hover:underline font-medium"
                >
                  {{ row[column.key] }}
                </NuxtLink>
              </template>
              <template v-else-if="column.type === 'currency'">
                {{ formatCurrency(row[column.key]) }}
              </template>
              <template v-else>
                {{ row[column.key] }}
              </template>
            </slot>
          </td>
        </tr>
        <tr v-if="!data || data.length === 0">
          <td
            :colspan="columns.length"
            class="px-4 py-8 text-center text-slate-400"
          >
            <slot name="empty">No data available</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  columns: {
    type: Array,
    required: true,
  },
  data: {
    type: Array,
    default: () => [],
  },
});

defineEmits(["cell-change"]);

const formatCurrency = (value) => {
  if (value === null || value === undefined) return "$0";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};
</script>
