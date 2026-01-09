<template>
  <div class="h-full flex flex-col">
    <AppPageHeader
      title="Work Order Master"
      add-link="/work-orders/tambah"
      add-label="New Work Order"
    >
      <template #actions>
        <AppDropdown
          v-model="selectedType"
          :options="typeOptions"
          placeholder="Filter Type"
          clear-label="All Types"
        />
      </template>
    </AppPageHeader>

    <AppSearchInput
      v-model="searchQuery"
      placeholder="Search work orders..."
      wrapper-class="mb-6"
    />

    <AppCard>
      <div v-if="pending" class="p-8 text-center text-slate-500">
        Loading work orders...
      </div>
      <div v-else-if="error" class="p-8 text-center text-red-500">
        Error loading work orders
      </div>
      <AppTable v-else :columns="columns" :data="filteredData" class="-m-6">
        <template #cell-wo="{ row }">
          <NuxtLink
            :to="`/work-orders/${row.wo}`"
            class="text-blue-500 hover:text-blue-700 hover:underline font-mono font-medium"
          >
            {{ row.wo }}
          </NuxtLink>
        </template>
        <template #cell-title="{ row }">
          <span class="font-semibold text-slate-700">{{ row.title }}</span>
        </template>
        <template #cell-type="{ row }">
          <AppBadge :variant="row.type === 'Planned' ? 'primary' : 'warning'">
            {{ row.type }}
          </AppBadge>
        </template>
        <template #cell-actions="{ row }">
          <div class="flex justify-end gap-2">
            <AppButton
              :to="`/work-orders/${row.wo}/edit`"
              variant="ghost"
              size="sm"
              icon="edit"
            />
            <AppButton
              variant="ghost"
              size="sm"
              icon="delete"
              icon-class="text-red-500"
              @click="deleteItem(row.wo)"
            />
          </div>
        </template>
      </AppTable>
    </AppCard>
  </div>
</template>

<script setup>
const { data, pending, error, refresh } = await useFetch("/api/work-orders");

const searchQuery = ref("");
const selectedType = ref(null);

const typeOptions = [
  { label: "Planned", value: "Planned" },
  { label: "Unplanned", value: "Unplanned" },
];

const columns = [
  { key: "wo", label: "WO Number" },
  { key: "title", label: "Title" },
  { key: "type", label: "Type" },
  {
    key: "hours",
    label: "Std. Hours",
    class: "text-right",
    cellClass: "text-right",
  },
  { key: "actions", label: "Actions", class: "text-right" },
];

const filteredData = computed(() => {
  if (!data.value || !data.value.data) return [];

  return data.value.data.filter((item) => {
    const query = searchQuery.value.toLowerCase();
    const matchSearch =
      String(item.wo).toLowerCase().includes(query) ||
      item.title.toLowerCase().includes(query);

    const matchType = selectedType.value
      ? item.type === selectedType.value
      : true;

    return matchSearch && matchType;
  });
});

const deleteItem = async (id) => {
  if (!confirm("Are you sure you want to delete this Work Order?")) return;
  try {
    await $fetch(`/api/work-orders/${id}`, { method: "DELETE" });
    refresh();
  } catch (e) {
    alert("Failed to delete");
  }
};
</script>
