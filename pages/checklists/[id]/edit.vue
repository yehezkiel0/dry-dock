<template>
  <div class="h-full flex flex-col pb-20">
    <!-- Breadcrumb -->
    <AppBreadcrumb
      :items="[
        { label: 'Checklist', to: '/checklists' },
        { label: form.name || 'Untitled', to: '' },
      ]"
    />

    <div v-if="pending" class="text-center py-20">Loading...</div>
    <div v-else class="max-w-3xl mx-auto w-full space-y-8">
      <!-- Main Details -->
      <div class="space-y-6">
        <div>
          <div class="flex justify-between items-baseline mb-1">
            <label class="block text-sm font-bold text-slate-800"
              >Checklist Name</label
            >
            <span class="text-xs text-slate-400">Required</span>
          </div>
          <input
            v-model="form.name"
            type="text"
            class="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm"
          />
        </div>

        <div>
          <label class="block text-sm font-bold text-slate-800 mb-1"
            >Description</label
          >
          <input
            v-model="form.description"
            type="text"
            class="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm"
          />
        </div>
      </div>

      <!-- Items Header -->
      <div
        class="flex justify-between items-end border-b border-slate-200 pb-4"
      >
        <h2 class="text-2xl font-bold text-slate-800">Checklist Items</h2>
        <button
          @click="addItem"
          class="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-6 rounded-lg transition-colors shadow-sm"
        >
          Add
        </button>
      </div>

      <!-- Items List (Vertical Layout) -->
      <div class="space-y-8">
        <div
          v-for="(item, index) in form.items"
          :key="index"
          class="relative group"
        >
          <!-- Index Number -->
          <div class="text-slate-400 text-lg mb-2 pl-1">{{ index + 1 }}</div>

          <!-- Delete Button (top right of item section) -->
          <button
            @click="removeItem(index)"
            class="absolute top-0 right-0 text-slate-300 hover:text-red-500 p-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>

          <div class="space-y-6">
            <!-- Item Title -->
            <div>
              <div class="flex justify-between items-baseline mb-1">
                <label class="block text-sm font-bold text-slate-800"
                  >Title</label
                >
                <span class="text-xs text-slate-400">Required</span>
              </div>
              <input
                v-model="item.title"
                type="text"
                class="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm"
                placeholder="e.g. Check temperature"
              />
            </div>

            <!-- Data Type -->
            <div>
              <div class="flex justify-between items-baseline mb-1">
                <label class="block text-sm font-bold text-slate-800"
                  >Data Type</label
                >
                <span class="text-xs text-slate-400">Required</span>
              </div>
              <div class="relative">
                <select
                  v-model="item.type"
                  class="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm appearance-none"
                >
                  <option>Status</option>
                  <option>Number field</option>
                  <option>Text field</option>
                  <option>Meter Reading</option>
                  <option>Multiple Choice</option>
                  <option>Inspection Check</option>
                </select>
                <div
                  class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500"
                >
                  <svg
                    class="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <!-- Divider -->
          <div
            class="border-b border-slate-100 mt-8"
            v-if="index < form.items.length - 1"
          ></div>
        </div>

        <div
          v-if="form.items.length === 0"
          class="text-center py-12 bg-slate-50 rounded-lg border border-dashed border-slate-300"
        >
          <p class="text-slate-400">
            No items yet. Click "Add" to start building.
          </p>
        </div>
      </div>

      <!-- Action Footer -->
      <div class="flex justify-start gap-4 pt-8 border-t border-slate-200">
        <button
          @click="save"
          class="px-8 py-3 bg-blue-400 hover:bg-blue-500 text-white rounded-lg font-bold shadow-md shadow-blue-100 transition-all text-sm"
        >
          Submit
        </button>
        <button
          type="button"
          @click="$router.back()"
          class="px-6 py-3 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-lg font-bold transition-colors text-sm"
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute();
const router = useRouter();

const { data: checklist, pending } = await useFetch(
  `/api/checklists/${route.params.id}`
);

const form = ref({
  name: "",
  description: "",
  status: "Active",
  version: "1.0",
  items: [],
});

watch(
  checklist,
  (newVal) => {
    if (newVal && newVal.data) {
      const d = newVal.data;
      form.value = {
        name: d.name || "",
        description: d.description || "",
        status: d.status || "Active",
        version: d.version || "1.0",
        items: d.items || [],
      };
    }
  },
  { immediate: true }
);

const addItem = () => {
  form.value.items.push({
    title: "",
    type: "Inspection Check",
  });
};

const removeItem = (index) => {
  form.value.items.splice(index, 1);
};

const save = async () => {
  try {
    await $fetch(`/api/checklists/${route.params.id}`, {
      method: "PUT",
      body: form.value,
    });
    router.push("/checklists");
  } catch (e) {
    alert("Failed to save checklist");
  }
};
</script>
