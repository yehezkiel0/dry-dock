<template>
  <div class="h-full flex flex-col pb-10">
    <!-- Navigation & Actions -->
    <div class="flex justify-between items-start mb-6">
      <AppBreadcrumb
        :items="[
          { label: 'Work Order Master', to: '/work-orders' },
          { label: workOrder?.title || route.params.id, to: '' },
        ]"
      />

      <div class="flex items-center gap-3">
        <AppTabs v-model="activeTab" :tabs="tabs" />
        <AppButton
          :to="`/work-orders/${route.params.id}/edit`"
          variant="outline"
        >
          Edit
        </AppButton>
      </div>
    </div>

    <div v-if="pending" class="text-center py-20 text-slate-400">
      Loading details...
    </div>

    <!-- General Tab -->
    <div v-else-if="activeTab === 'general'" class="space-y-6">
      <!-- Header Card -->
      <AppCard body-class="p-6">
        <div class="flex items-start justify-between">
          <div>
            <AppBadge variant="primary" class="mb-2">{{
              workOrder?.wo
            }}</AppBadge>
            <h1 class="text-2xl font-bold text-slate-900 mb-2">
              {{ workOrder?.title }}
            </h1>
            <p class="text-slate-500 text-sm max-w-xl">
              {{ workOrder?.description || "No description available." }}
            </p>
          </div>
          <div class="text-right">
            <div class="text-3xl font-bold text-slate-800">
              {{ workOrder?.hours || 0 }}h
            </div>
            <div class="text-xs text-slate-400 uppercase">Est. Hours</div>
          </div>
        </div>
      </AppCard>

      <!-- Info Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Details -->
        <AppCard title="Details" header-bg class="lg:col-span-2">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <span class="text-xs text-slate-500">Job Type</span>
              <p class="font-medium text-slate-800">
                {{ workOrder?.type || "Planned" }}
              </p>
            </div>
            <div>
              <span class="text-xs text-slate-500">Job Code</span>
              <p class="font-medium text-slate-800 font-mono">
                {{ workOrder?.wo }}
              </p>
            </div>
            <div>
              <span class="text-xs text-slate-500">Status</span>
              <p class="font-medium text-slate-800">Open</p>
            </div>
            <div>
              <span class="text-xs text-slate-500">Priority</span>
              <p class="font-medium text-slate-800">Normal</p>
            </div>
          </div>
        </AppCard>

        <!-- Status -->
        <AppCard title="Schedule" header-bg>
          <div class="space-y-3">
            <div class="flex justify-between">
              <span class="text-xs text-slate-500">Start Date</span>
              <span class="text-sm font-medium">-</span>
            </div>
            <div class="flex justify-between">
              <span class="text-xs text-slate-500">Due Date</span>
              <span class="text-sm font-medium">-</span>
            </div>
            <div class="flex justify-between">
              <span class="text-xs text-slate-500">Completed</span>
              <span class="text-sm font-medium">-</span>
            </div>
          </div>
        </AppCard>
      </div>

      <!-- Sub Jobs -->
      <AppCard header-bg>
        <template #header>
          <div class="flex items-center justify-between">
            <h3 class="font-bold text-slate-800">Sub Jobs</h3>
            <AppButton variant="primary" size="sm">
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
              Add
            </AppButton>
          </div>
        </template>

        <AppTable :columns="subJobColumns" :data="subJobs" class="-mx-6 -mb-6">
          <template #cell-description="{ row }">
            <span class="font-medium text-slate-700">{{
              row.description
            }}</span>
          </template>
          <template #cell-status="{ row }">
            <AppBadge :variant="row.completed ? 'success' : 'warning'">
              {{ row.completed ? "Done" : "Pending" }}
            </AppBadge>
          </template>
        </AppTable>
      </AppCard>

      <!-- Checklists -->
      <AppCard header-bg>
        <template #header>
          <div class="flex items-center justify-between">
            <h3 class="font-bold text-slate-800">Checklists</h3>
            <AppButton variant="primary" size="sm">Add Checklist</AppButton>
          </div>
        </template>

        <div
          v-if="checklists.length === 0"
          class="text-center py-8 text-slate-400"
        >
          No checklists attached.
        </div>
        <div v-else class="space-y-3">
          <div
            v-for="checklist in checklists"
            :key="checklist.id"
            class="flex items-center justify-between p-4 border border-slate-200 rounded-lg"
          >
            <div class="flex items-center gap-3">
              <div
                class="w-10 h-10 bg-blue-50 text-blue-500 rounded-lg flex items-center justify-center"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <h4 class="font-medium text-slate-800">{{ checklist.name }}</h4>
                <p class="text-xs text-slate-500">
                  {{ checklist.description }}
                </p>
              </div>
            </div>
            <AppToggle v-model="checklist.completed" />
          </div>
        </div>
      </AppCard>
    </div>

    <!-- Tasks Tab -->
    <div v-else-if="activeTab === 'tasks'" class="space-y-6">
      <AppCard title="Tasks" header-bg>
        <p class="text-slate-500 text-center py-8">No tasks available.</p>
      </AppCard>
    </div>

    <!-- Purchase Orders Tab -->
    <div v-else-if="activeTab === 'purchase-orders'" class="space-y-6">
      <AppCard title="Purchase Orders" header-bg>
        <p class="text-slate-500 text-center py-8">
          No purchase orders available.
        </p>
      </AppCard>
    </div>
  </div>
</template>

<script setup>
const route = useRoute();
const { data, pending } = await useFetch(`/api/work-orders/${route.params.id}`);

const workOrder = computed(() => data.value?.data);

const activeTab = ref("general");
const tabs = [
  { label: "General", value: "general" },
  { label: "Tasks", value: "tasks" },
  { label: "Purchase Orders", value: "purchase-orders" },
];

const subJobColumns = [
  { key: "description", label: "Description" },
  {
    key: "hours",
    label: "Hours",
    class: "text-right",
    cellClass: "text-right",
  },
  { key: "status", label: "Status" },
];

const subJobs = ref([
  { id: 1, description: "Inspection", hours: 4, completed: true },
  { id: 2, description: "Cleaning", hours: 2, completed: false },
]);

const checklists = ref([
  {
    id: 1,
    name: "Safety Check",
    description: "Pre-work safety inspection",
    completed: false,
  },
]);
</script>
