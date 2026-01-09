<template>
  <div class="h-full flex flex-col">
    <div
      v-if="pending"
      class="flex-1 flex items-center justify-center text-slate-500"
    >
      Loading...
    </div>
    <div v-else-if="error" class="bg-red-50 text-red-700 p-4 rounded-lg">
      {{ error.message }}
    </div>
    <div v-else>
      <!-- Header Area -->
      <div
        class="bg-white border-b border-slate-200 -mx-8 -mt-8 px-8 pt-8 pb-0 mb-12 sticky top-0 z-10"
      >
        <div class="flex justify-between items-start mb-6">
          <div class="flex gap-4">
            <div
              class="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center shrink-0"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>
            <div>
              <div class="flex items-center gap-3">
                <h1 class="text-2xl font-bold text-slate-800">
                  {{ dockData.data.nama_kapal }}
                </h1>
                <span
                  class="px-2.5 py-0.5 rounded-full text-xs font-semibold border"
                  :class="kelasStatus(dockData.data.status)"
                >
                  {{ dockData.data.status }}
                </span>
              </div>
              <div class="text-slate-500 text-sm mt-1 flex items-center gap-2">
                <span>{{ dockData.data.id }}</span>
                <span>•</span>
                <span>{{ dockData.data.lokasi || "No Location" }}</span>
              </div>
            </div>
          </div>
          <div class="flex gap-2">
            <button
              class="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium py-2 px-4 rounded-lg transition-colors flex items-center gap-2 text-sm shadow-sm"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
                />
              </svg>
              Export
            </button>
            <NuxtLink
              :to="`/dock/${dockData.data.id}/edit`"
              class="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors no-underline flex items-center gap-2 text-sm shadow-sm"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
              Edit
            </NuxtLink>
          </div>
        </div>

        <!-- Tabs -->
        <div class="flex gap-8 border-b border-slate-200">
          <button
            v-for="tab in [
              'General',
              'Specifications',
              'Tasks',
              'Sourcing',
              'Execution',
              'Reporting',
              'Costs',
            ]"
            :key="tab"
            @click="activeTab = tab"
            class="pb-3 text-sm font-medium border-b-2 transition-colors"
            :class="
              activeTab === tab
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            "
          >
            {{ tab }}
          </button>
        </div>
      </div>

      <!-- Tab Content (General) -->
      <div v-show="activeTab === 'General'" class="space-y-6 max-w-5xl">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Left Column -->
          <div class="lg:col-span-2 space-y-6">
            <div
              class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm"
            >
              <h3
                class="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4 flex items-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4 text-slate-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Project Details
              </h3>
              <div class="grid grid-cols-2 gap-y-6 gap-x-4">
                <div>
                  <div
                    class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1"
                  >
                    Created
                  </div>
                  <div class="text-sm font-medium text-slate-700">
                    {{
                      subStringTgl(
                        dockData.data.dibuat_pada || new Date().toISOString()
                      )
                    }}
                  </div>
                </div>
                <div>
                  <div
                    class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1"
                  >
                    Dock NO
                  </div>
                  <div class="text-sm font-medium text-slate-700 font-mono">
                    {{ dockData.data.id }}
                  </div>
                </div>
                <div class="col-span-2">
                  <div
                    class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1"
                  >
                    Description
                  </div>
                  <div class="text-sm text-slate-600 leading-relaxed">
                    {{ dockData.data.deskripsi || "No description provided." }}
                  </div>
                </div>
              </div>
            </div>

            <div
              class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm"
            >
              <h3
                class="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4 flex items-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4 text-slate-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Schedule
              </h3>
              <div
                class="flex items-center justify-between bg-slate-50 p-4 rounded-lg border border-slate-100"
              >
                <div class="text-center flex-1 border-r border-slate-200">
                  <div class="text-xs text-slate-500 mb-1">Planned Start</div>
                  <div class="font-semibold text-slate-800">
                    {{ subStringTgl(dockData.data.tgl_mulai) }}
                  </div>
                </div>
                <div class="text-center px-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5 text-slate-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </div>
                <div class="text-center flex-1 border-l border-slate-200">
                  <div class="text-xs text-slate-500 mb-1">Planned End</div>
                  <div class="font-semibold text-slate-800">
                    {{ subStringTgl(dockData.data.tgl_selesai) }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column -->
          <div class="space-y-6">
            <div
              class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm"
            >
              <h3
                class="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4"
              >
                Budget Info
              </h3>
              <div>
                <div
                  class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1"
                >
                  Total Budget
                </div>
                <div class="text-2xl font-bold text-slate-800 font-mono">
                  {{ formatRupiah(dockData.data.anggaran) }}
                </div>
              </div>
              <hr class="my-4 border-slate-100" />
              <div class="flex justify-between items-center text-sm">
                <span class="text-slate-500">Currency</span>
                <span class="font-medium text-slate-700">IDR</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tab Content (Tasks) -->
      <div v-show="activeTab === 'Tasks'" class="space-y-6 max-w-5xl">
        <div
          class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
        >
          <div
            class="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50"
          >
            <h3 class="text-lg font-bold text-slate-800">Work Orders</h3>
            <NuxtLink
              to="/work-orders/tambah"
              class="text-sm bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium no-underline"
            >
              + Add Work Order
            </NuxtLink>
          </div>
          <div v-if="workOrders && workOrders.length > 0">
            <table class="w-full text-left text-sm text-slate-600">
              <thead
                class="bg-slate-50 text-slate-700 uppercase font-semibold text-xs border-b border-slate-200"
              >
                <tr>
                  <th class="px-6 py-4">WO Number</th>
                  <th class="px-6 py-4">Title</th>
                  <th class="px-6 py-4">Spec</th>
                  <th class="px-6 py-4">Checklists</th>
                  <th class="px-6 py-4">Type</th>
                  <th class="px-6 py-4">Hours</th>
                  <th class="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr
                  v-for="wo in workOrders"
                  :key="wo.wo"
                  class="hover:bg-slate-50 transition-colors"
                >
                  <td class="px-6 py-4 font-mono font-medium text-slate-900">
                    {{ wo.wo }}
                  </td>
                  <td class="px-6 py-4 font-medium text-slate-800">
                    {{ wo.title }}
                  </td>
                  <td class="px-6 py-4 text-slate-600">
                    <span
                      v-if="wo.spec_code"
                      class="bg-slate-100 border border-slate-200 px-2 py-1 rounded text-xs font-mono"
                    >
                      {{ wo.spec_code }}
                    </span>
                    <span v-else class="text-slate-400 italic">None</span>
                  </td>
                  <td class="px-6 py-4 text-slate-600">
                    <div
                      v-if="wo.checklist_ids && wo.checklist_ids.length"
                      class="flex items-center gap-1"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="h-4 w-4 text-blue-500"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clip-rule="evenodd"
                        />
                      </svg>
                      <span class="font-medium">{{
                        wo.checklist_ids.length
                      }}</span>
                      <span class="text-xs">Linked</span>
                    </div>
                    <span v-else class="text-slate-400">-</span>
                  </td>
                  <td class="px-6 py-4">
                    <span
                      class="px-2 py-1 rounded-full text-xs font-semibold border"
                      :class="
                        wo.type === 'Urgent'
                          ? 'bg-red-50 text-red-700 border-red-100'
                          : 'bg-blue-50 text-blue-700 border-blue-100'
                      "
                    >
                      {{ wo.type }}
                    </span>
                  </td>
                  <td class="px-6 py-4">{{ wo.hours }} hrs</td>
                  <td class="px-6 py-4">
                    <span class="text-emerald-600 font-medium">Open</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-else class="p-10 text-center text-slate-500">
            No work orders assignments found for this dock project.
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute();
const id = route.params.id;

const activeTab = ref("General");

const {
  data: dockData,
  pending,
  error,
} = await useFetch(`/api/dock/${id}`, {
  key: `dock-${id}`,
});

// Fetch Work Orders related to this dock
const { data: workOrders } = await useFetch("/api/work-orders", {
  query: { dock_id: id },
  key: `wo-${id}`,
  // Client-side filtering if API returns all
  transform: (wos) => {
    return (wos.data || []).filter((wo) => wo.dock_id === id);
  },
});

const formatRupiah = (angka) => {
  if (!angka) return "Rp 0";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
};

const subStringTgl = (tgl) => {
  if (!tgl) return "-";
  return new Date(tgl).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const kelasStatus = (status) => {
  const s = (status || "").toLowerCase();
  if (s.includes("selesai"))
    return "bg-emerald-50 text-emerald-700 border-emerald-100";
  if (s.includes("kerja")) return "bg-amber-50 text-amber-700 border-amber-100";
  return "bg-sky-50 text-sky-700 border-sky-100";
};
</script>
