<template>
  <div class="h-full flex flex-col">
    <AppPageHeader
      title="Spec Groups"
      add-link="/specs/tambah"
      add-label="Add Spec Group"
    >
      <template #actions>
        <AppDropdown
          v-model="selectedCategory"
          :options="categoryOptions"
          placeholder="Filter Category"
          clear-label="All Categories"
        />
      </template>
    </AppPageHeader>

    <AppSearchInput
      v-model="searchQuery"
      placeholder="Search specs..."
      wrapper-class="mb-6"
    />

    <AppCard>
      <div v-if="pending" class="p-8 text-center text-slate-500">
        Loading specs...
      </div>
      <div v-else-if="error" class="p-8 text-center text-red-500">
        Error loading specs
      </div>
      <AppTable v-else :columns="columns" :data="filteredData" class="-m-6">
        <template #cell-code="{ row }">
          <span class="font-mono font-medium text-slate-600">{{
            row.code
          }}</span>
        </template>
        <template #cell-status="{ row }">
          <AppBadge variant="success">{{ row.status }}</AppBadge>
        </template>
        <template #cell-actions="{ row }">
          <div class="flex justify-end gap-2">
            <AppButton
              :to="`/specs/${row.code}/edit`"
              variant="ghost"
              size="sm"
              icon="edit"
            />
            <AppButton
              variant="ghost"
              size="sm"
              icon="delete"
              icon-class="text-red-500"
              @click="deleteItem(row.code)"
            />
          </div>
        </template>
      </AppTable>
    </AppCard>
  </div>
</template>

<script setup>
const { data, pending, error, refresh } = await useFetch("/api/specs");

const searchQuery = ref("");
const selectedCategory = ref(null);

const categoryOptions = computed(() => {
  if (!data.value || !data.value.data) return [];
  const categories = [...new Set(data.value.data.map((item) => item.category))];
  return categories.map((cat) => ({ label: cat, value: cat }));
});

const columns = [
  { key: "code", label: "Code" },
  { key: "description", label: "Description" },
  { key: "category", label: "Category" },
  { key: "status", label: "Status" },
  { key: "actions", label: "Actions", class: "text-right" },
];

const filteredData = computed(() => {
  if (!data.value || !data.value.data) return [];

  return data.value.data.filter((item) => {
    const query = searchQuery.value.toLowerCase();
    const matchSearch =
      item.code.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);

    const matchCategory = selectedCategory.value
      ? item.category === selectedCategory.value
      : true;

    return matchSearch && matchCategory;
  });
});

const deleteItem = async (code) => {
  if (!confirm("Delete this Spec Group?")) return;
  try {
    await $fetch(`/api/specs/${code}`, { method: "DELETE" });
    refresh();
  } catch (e) {
    alert("Failed to delete");
  }
};
</script>
