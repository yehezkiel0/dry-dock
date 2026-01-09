<template>
  <div class="h-full">
    <div
      class="bg-gradient-to-br from-slate-800 to-slate-700 text-white p-10 rounded-xl mb-8"
    >
      <h1 class="text-3xl font-bold mb-2">
        Selamat Datang di Sistem Manajemen Dry Dock
      </h1>
      <p class="text-slate-200">
        Kelola jadwal, anggaran, dan status perbaikan kapal dengan mudah.
      </p>
    </div>

    <div v-if="pending" class="text-center py-10 text-slate-500">
      Loading dashboard data...
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <div class="bg-white p-6 rounded-lg shadow-sm">
        <h3
          class="text-slate-500 text-sm uppercase tracking-wide font-bold mb-4"
        >
          Total Proyek
        </h3>
        <p class="text-4xl font-bold text-blue-500 mb-2">
          {{ totalProjects }}
        </p>
        <NuxtLink
          to="/dock"
          class="text-blue-500 font-medium hover:text-blue-600 no-underline"
          >Lihat Semua</NuxtLink
        >
      </div>

      <div class="bg-white p-6 rounded-lg shadow-sm">
        <h3
          class="text-slate-500 text-sm uppercase tracking-wide font-bold mb-4"
        >
          Status Pengerjaan
        </h3>
        <div v-if="Object.keys(statusCounts).length > 0">
          <p
            v-for="(count, status) in statusCounts"
            :key="status"
            class="mb-1 text-slate-700 flex justify-between"
          >
            <span>{{ status }}</span>
            <span class="font-bold">{{ count }}</span>
          </p>
        </div>
        <p v-else class="text-slate-400 italic">Belum ada proyek aktif</p>
      </div>

      <div
        class="bg-white p-6 rounded-lg shadow-sm flex flex-col justify-between"
      >
        <h3
          class="text-slate-500 text-sm uppercase tracking-wide font-bold mb-4"
        >
          Aksi Cepat
        </h3>
        <NuxtLink
          to="/dock/tambah"
          class="block w-full text-center bg-blue-600 text-white font-medium py-2 px-4 rounded hover:bg-blue-700 transition-colors no-underline"
        >
          + Buat Proyek Baru
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
const { data, pending } = await useFetch("/api/dock");

const totalProjects = computed(() => {
  return data.value?.data?.length || 0;
});

const statusCounts = computed(() => {
  if (!data.value?.data) return {};

  return data.value.data.reduce((acc, curr) => {
    const status = curr.status || "Unknown";
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {});
});
</script>
