<template>
  <div>
    <AppBreadcrumb
      :items="[
        { label: 'Home', to: '/' },
        { label: 'Work Orders', to: '/work-orders' },
        { label: route.params.id, to: `/work-orders/${route.params.id}` },
        { label: 'Edit', to: '' },
      ]"
    />

    <div v-if="pending" class="text-center py-20">Loading...</div>
    <div
      v-else
      class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden max-w-2xl mx-auto"
    >
      <div class="p-6 border-b border-slate-100 bg-slate-50">
        <h2 class="text-xl font-bold text-slate-800">
          Edit Work Order: {{ route.params.id }}
        </h2>
      </div>

      <form @submit.prevent="submit" class="p-6 space-y-6">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1"
            >Title</label
          >
          <input
            v-model="form.title"
            type="text"
            required
            class="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
          />
        </div>

        <div class="grid grid-cols-1 gap-6">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1"
              >Assign to Dock (Project)</label
            >
            <select
              v-model="form.dock_id"
              class="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
            >
              <option value="">No Project Assigned</option>
              <option
                v-for="dock in docks.data"
                :key="dock.id"
                :value="dock.id"
              >
                {{ dock.nama_kapal }} ({{ dock.id }})
              </option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1"
              >Standard Specification</label
            >
            <select
              v-model="form.spec_code"
              class="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
            >
              <option value="">No Specification</option>
              <option
                v-for="spec in specs.data"
                :key="spec.code"
                :value="spec.code"
              >
                {{ spec.code }} - {{ spec.description }}
              </option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2"
              >Required Checklists</label
            >
            <div
              class="space-y-2 border border-slate-200 rounded-lg p-4 max-h-40 overflow-y-auto"
            >
              <div
                v-for="cl in checklists.data"
                :key="cl.id"
                class="flex items-center gap-3"
              >
                <input
                  type="checkbox"
                  :id="`cl-${cl.id}`"
                  :value="cl.id"
                  v-model="form.checklist_ids"
                  class="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <label
                  :for="`cl-${cl.id}`"
                  class="text-sm text-slate-700 cursor-pointer select-none"
                >
                  {{ cl.name }}
                  <span class="text-slate-400 text-xs"
                    >(v{{ cl.version }})</span
                  >
                </label>
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1"
              >Type</label
            >
            <select
              v-model="form.type"
              required
              class="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
            >
              <option>Planned</option>
              <option>Unplanned</option>
              <option>Urgent</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1"
              >Std. Hours</label
            >
            <input
              v-model="form.hours"
              type="number"
              required
              class="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
            />
          </div>
        </div>

        <div class="pt-4 flex justify-end gap-3">
          <button
            type="button"
            @click="$router.back()"
            class="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-bold shadow-md shadow-blue-200 transition-all"
          >
            Update Work Order
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
const route = useRoute();
const router = useRouter();

const { data: wo, pending } = await useFetch(
  `/api/work-orders/${route.params.id}`
);
const { data: docks } = await useFetch("/api/dock");
const { data: specs } = await useFetch("/api/specs");
const { data: checklists } = await useFetch("/api/checklists");

const form = ref({
  title: "",
  type: "",
  hours: 0,
  dock_id: "",
  spec_code: "",
  checklist_ids: [],
});

watch(
  wo,
  (newVal) => {
    if (newVal && newVal.data) {
      form.value = {
        ...newVal.data,
        // Ensure checklist_ids is an array if missing
        checklist_ids: newVal.data.checklist_ids || [],
      };
    }
  },
  { immediate: true }
);

const submit = async () => {
  try {
    await $fetch(`/api/work-orders/${route.params.id}`, {
      method: "PUT",
      body: form.value,
    });
    router.push(`/work-orders/${route.params.id}`);
  } catch (e) {
    alert("Failed to update");
  }
};
</script>
