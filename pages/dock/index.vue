<template>
  <div class="h-full flex flex-col">
    <AppPageHeader
      title="Dry Docks"
      add-link="/dock/tambah"
      add-label="Add Item"
    >
      <template #actions>
        <AppDropdown
          v-model="selectedStatus"
          :options="statusOptions"
          placeholder="Filter Status"
          clear-label="All Status"
        />
      </template>
    </AppPageHeader>

    <AppSearchInput
      v-model="searchQuery"
      placeholder="Search dry docks..."
      wrapper-class="mb-6"
    />

    <div v-if="pending" class="text-center py-20 text-slate-400">
      Loading data...
    </div>

    <div
      v-else-if="error"
      class="bg-red-50 text-red-700 p-4 rounded-lg mb-4 text-sm"
    >
      Error loading data: {{ error.message }}
    </div>

    <AppCard v-else>
      <AppTable :columns="columns" :data="filteredData" class="-m-6">
        <template #cell-id="{ row }">
          <NuxtLink
            :to="`/dock/${row.id}`"
            class="text-blue-500 hover:text-blue-700 hover:underline font-medium"
          >
            {{ row.id }}
          </NuxtLink>
        </template>
        <template #cell-vessel="{ row }">
          <div class="font-semibold text-slate-800">{{ row.nama_kapal }}</div>
          <div class="text-xs text-slate-500 mt-0.5 max-w-xs truncate">
            {{ row.deskripsi }}
          </div>
        </template>
        <template #cell-status="{ row }">
          <AppBadge :variant="getStatusVariant(row.status)">{{
            row.status
          }}</AppBadge>
        </template>
        <template #cell-anggaran="{ row }">
          <span class="font-mono">{{ formatRupiah(row.anggaran) }}</span>
        </template>
        <template #cell-actions="{ row }">
          <div class="flex justify-end gap-2">
            <AppButton
              :to="`/dock/${row.id}/edit`"
              variant="ghost"
              size="sm"
              icon="edit"
            />
            <AppButton
              variant="ghost"
              size="sm"
              icon="delete"
              icon-class="text-red-500"
              @click="hapusData(row.id)"
            />
          </div>
        </template>
      </AppTable>
    </AppCard>
  </div>
</template>

<script setup>
const { data, pending, error, refresh } = await useFetch("/api/dock");

const searchQuery = ref("");
const selectedStatus = ref(null);

const statusOptions = [
  { label: "Perencanaan", value: "Perencanaan" },
  { label: "Dalam Pengerjaan", value: "Dalam Pengerjaan" },
  { label: "Selesai", value: "Selesai" },
];

const columns = [
  { key: "id", label: "No. Dock" },
  { key: "vessel", label: "Vessel / Description" },
  { key: "lokasi", label: "Shipyard" },
  { key: "status", label: "Status" },
  {
    key: "anggaran",
    label: "Budget",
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
      String(item.id).toLowerCase().includes(query) ||
      item.nama_kapal.toLowerCase().includes(query) ||
      (item.lokasi && item.lokasi.toLowerCase().includes(query));

    const matchStatus = selectedStatus.value
      ? item.status === selectedStatus.value
      : true;

    return matchSearch && matchStatus;
  });
});

const formatRupiah = (angka) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
};

const getStatusVariant = (status) => {
  const s = status.toLowerCase();
  if (s.includes("selesai")) return "success";
  if (s.includes("kerja") || s.includes("execution")) return "warning";
  return "info";
};

const hapusData = async (id) => {
  if (!confirm("Are you sure you want to delete this item?")) return;
  try {
    await $fetch(`/api/dock/${id}`, { method: "DELETE" });
    refresh();
  } catch (err) {
    alert("Failed to delete item");
  }
};
</script>
