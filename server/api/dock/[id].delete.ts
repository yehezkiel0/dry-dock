import { bacaData, tulisData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");

  const db = await bacaData();
  let docks = Array.isArray(db) ? db : db.docks || [];

  const initialLength = docks.length;
  docks = docks.filter((item: any) => item.id !== id);

  if (docks.length === initialLength) {
    throw createError({
      statusCode: 404,
      statusMessage: "Data tidak ditemukan",
    });
  }

  if (Array.isArray(db)) {
    await tulisData(docks);
  } else {
    db.docks = docks;
    await tulisData(db);
  }

  return {
    sukses: true,
    pesan: "Data berhasil dihapus",
  };
});
