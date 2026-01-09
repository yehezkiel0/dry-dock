<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Tambah Data Docking Baru</h1>
      <NuxtLink
        to="/dock"
        class="bg-slate-500 hover:bg-slate-600 text-white font-medium py-2 px-4 rounded transition-colors no-underline"
      >
        Kembali
      </NuxtLink>
    </div>

    <div class="bg-white rounded-lg shadow-sm p-6 max-w-4xl mx-auto">
      <form @submit.prevent="simpanData">
        <div class="mb-5">
          <label class="block mb-2 font-medium text-slate-700"
            >Nama Kapal</label
          >
          <input
            v-model="form.nama_kapal"
            type="text"
            required
            placeholder="Masukkan nama kapal"
            class="w-full p-2.5 border border-slate-300 rounded-md focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          <div>
            <label class="block mb-2 font-medium text-slate-700"
              >Lokasi Galangan</label
            >
            <input
              v-model="form.lokasi"
              type="text"
              placeholder="Contoh: Batam Shipyard"
              class="w-full p-2.5 border border-slate-300 rounded-md focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div>
            <label class="block mb-2 font-medium text-slate-700">Status</label>
            <select
              v-model="form.status"
              class="w-full p-2.5 border border-slate-300 rounded-md focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white"
            >
              <option>Perencanaan</option>
              <option>Dalam Pengerjaan</option>
              <option>Selesai</option>
              <option>Ditunda</option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          <div>
            <label class="block mb-2 font-medium text-slate-700"
              >Tanggal Mulai</label
            >
            <input
              v-model="form.tgl_mulai"
              type="date"
              class="w-full p-2.5 border border-slate-300 rounded-md focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div>
            <label class="block mb-2 font-medium text-slate-700"
              >Tanggal Selesai</label
            >
            <input
              v-model="form.tgl_selesai"
              type="date"
              class="w-full p-2.5 border border-slate-300 rounded-md focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        <div class="mb-5">
          <label class="block mb-2 font-medium text-slate-700"
            >Anggaran (Rp)</label
          >
          <input
            v-model="form.anggaran"
            type="number"
            placeholder="0"
            class="w-full p-2.5 border border-slate-300 rounded-md focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div class="mb-5">
          <label class="block mb-2 font-medium text-slate-700"
            >Deskripsi Pekerjaan</label
          >
          <textarea
            v-model="form.deskripsi"
            rows="4"
            placeholder="Detail pekerjaan..."
            class="w-full p-2.5 border border-slate-300 rounded-md focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          ></textarea>
        </div>

        <div class="flex justify-end mt-6">
          <button
            type="submit"
            class="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-6 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            :disabled="sedangProses"
          >
            {{ sedangProses ? "Menyimpan..." : "Simpan Data" }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
const router = useRouter();
const sedangProses = ref(false);

const form = reactive({
  nama_kapal: "",
  lokasi: "",
  status: "Perencanaan",
  tgl_mulai: "",
  tgl_selesai: "",
  anggaran: 0,
  deskripsi: "",
});

const simpanData = async () => {
  sedangProses.value = true;
  try {
    await $fetch("/api/dock", {
      method: "POST",
      body: form,
    });
    router.push("/dock");
  } catch (err) {
    alert("Gagal menyimpan data: " + err.message);
  } finally {
    sedangProses.value = false;
  }
};
</script>
