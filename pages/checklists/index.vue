<template>
  <div class="h-full flex flex-col">
    <AppPageHeader
      title="Checklists"
      add-link="/checklists/tambah"
      add-label="New Checklist"
    />

    <AppSearchInput
      v-model="searchQuery"
      placeholder="Search checklists..."
      wrapper-class="mb-6"
    />

    <div v-if="pending" class="p-8 text-center text-slate-500">
      Loading checklists...
    </div>
    <div v-else-if="error" class="p-8 text-center text-red-500">
      Error loading checklists
    </div>
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <AppCard
        v-for="item in filteredData"
        :key="item.id"
        body-class="p-6"
        class="hover:shadow-md transition-shadow group"
      >
        <NuxtLink :to="`/checklists/${item.id}/edit`" class="block">
          <div class="flex justify-between items-start mb-4">
            <div class="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <AppIcon name="check" size="lg" />
            </div>
            <div class="flex items-center gap-2">
              <AppBadge variant="neutral" size="xs"
                >Ver {{ item.version }}</AppBadge
              >
              <AppButton
                variant="ghost"
                size="sm"
                icon="delete"
                icon-class="text-red-500"
                class="!p-1"
                @click.prevent.stop="deleteItem(item.id)"
              />
            </div>
          </div>
          <h3
            class="text-lg font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors"
          >
            {{ item.name }}
          </h3>
          <p class="text-sm text-slate-500 mb-4">
            {{ item.itemsCount }} items to check
          </p>
          <div class="flex items-center gap-2 text-xs text-slate-400">
            <AppIcon name="clock" size="xs" />
            Updated {{ item.updated }}
          </div>
        </NuxtLink>
      </AppCard>
      <div
        v-if="filteredData.length === 0"
        class="col-span-full text-center py-8 text-slate-400"
      >
        No checklists found.
      </div>
    </div>
  </div>
</template>

<script setup>
const { data, pending, error, refresh } = await useFetch("/api/checklists");

const searchQuery = ref("");

const filteredData = computed(() => {
  if (!data.value || !data.value.data) return [];

  return data.value.data.filter((item) => {
    const query = searchQuery.value.toLowerCase();
    return item.name.toLowerCase().includes(query);
  });
});

const deleteItem = async (id) => {
  if (!confirm("Delete this checklist?")) return;
  try {
    await $fetch(`/api/checklists/${id}`, { method: "DELETE" });
    refresh();
  } catch (e) {
    alert("Failed to delete");
  }
};
</script>
