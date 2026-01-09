import { bacaData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  try {
    const db = await bacaData();
    // Prioritize safety: if array (old format), return it (migration handling), else return db.docks
    const dataDock = Array.isArray(db) ? db : db.docks || [];

    return {
      sukses: true,
      pesan: "Data berhasil diambil",
      data: dataDock,
    };
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Terjadi kesalahan saat mengambil data",
    });
  }
});
