import { bacaData, tulisData } from "~/server/utils/db";
import { randomUUID } from "node:crypto";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  // Validasi sederhana
  if (!body.nama_kapal || !body.status) {
    throw createError({
      statusCode: 400,
      statusMessage: "Nama kapal dan status harus diisi",
    });
  }

  const db = await bacaData();
  // Handle migration if db is array
  const currentDocks = Array.isArray(db) ? db : db.docks || [];

  const newItem = {
    id: `DD-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)
      .toString()
      .padStart(3, "0")}`,
    ...body,
  };

  currentDocks.push(newItem);

  // If db was array, we now might want to convert or just save back (but let's respect the new structure if possible)
  // For safety in this "mixed" state, if it was array, we save as array. If object, save as object.
  // BUT, we just migrated it file-side to object. So lets assume object.

  let newDb = db;
  if (Array.isArray(db)) {
    // Fallback if file wasn't updated yet? But I just updated it.
    // Let's force strict Object structure now.
    newDb = { docks: currentDocks, specs: [], workOrders: [], checklists: [] };
  } else {
    newDb.docks = currentDocks;
  }

  await tulisData(newDb);

  return {
    sukses: true,
    pesan: "Data berhasil ditambahkan",
    data: newItem,
  };
});
