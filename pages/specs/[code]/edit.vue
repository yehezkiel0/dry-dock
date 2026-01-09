<template>
  <div>
    <AppBreadcrumb
      :items="[
        { label: 'Home', to: '/' },
        { label: 'Spec Groups', to: '/specs' },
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
          Edit Spec: {{ route.params.code }}
        </h2>
      </div>

      <form @submit.prevent="submit" class="p-6 space-y-6">
        <div class="grid grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1"
              >Code</label
            >
            <!-- Code is primary key here, ideally read-only or handled carefully. Let's make it readonly -->
            <input
              :value="route.params.code"
              type="text"
              disabled
              class="w-full px-4 py-2 bg-slate-100 border border-slate-300 rounded-lg text-sm text-slate-500 cursor-not-allowed"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1"
              >Category</label
            >
            <select
              v-model="form.category"
              required
              class="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
            >
              <option>Hull</option>
              <option>Machinery</option>
              <option>Electrical</option>
              <option>Piping</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1"
            >Description</label
          >
          <textarea
            v-model="form.description"
            rows="3"
            required
            class="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
          ></textarea>
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1"
            >Status</label
          >
          <select
            v-model="form.status"
            required
            class="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>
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
            Update Spec
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
const route = useRoute();
const router = useRouter();

const { data: spec, pending } = await useFetch(
  `/api/specs/${route.params.code}`
);

const form = ref({
  description: "",
  category: "",
  status: "",
});

watch(
  spec,
  (newVal) => {
    if (newVal && newVal.data) {
      form.value = { ...newVal.data };
    }
  },
  { immediate: true }
);

const submit = async () => {
  try {
    await $fetch(`/api/specs/${route.params.code}`, {
      method: "PUT",
      body: form.value,
    });
    router.push("/specs");
  } catch (e) {
    alert("Failed to update");
  }
};
</script>
