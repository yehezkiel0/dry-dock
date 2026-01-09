<template>
  <div>
    <AppBreadcrumb
      :items="[
        { label: 'Home', to: '/' },
        { label: 'Checklists', to: '/checklists' },
        { label: 'New Checklist', to: '' },
      ]"
    />

    <div
      class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden max-w-2xl mx-auto"
    >
      <div class="p-6 border-b border-slate-100 bg-slate-50">
        <h2 class="text-xl font-bold text-slate-800">Create Checklist</h2>
      </div>

      <form @submit.prevent="submit" class="p-6 space-y-6">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1"
            >Checklist Name</label
          >
          <input
            v-model="form.name"
            type="text"
            required
            class="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
          />
        </div>

        <div class="grid grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1"
              >Version</label
            >
            <input
              v-model="form.version"
              type="text"
              required
              class="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1"
              >Items Count</label
            >
            <input
              v-model="form.itemsCount"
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
            Save Checklist
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
const router = useRouter();
const form = ref({
  name: "",
  version: "1.0",
  itemsCount: 0,
});

const submit = async () => {
  try {
    await $fetch("/api/checklists", {
      method: "POST",
      body: form.value,
    });
    router.push("/checklists");
  } catch (e) {
    alert("Failed to create checklist");
  }
};
</script>
