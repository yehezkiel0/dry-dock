import { bacaData, tulisData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");
  const body = await readBody(event);

  const db = await bacaData();
  let docks = Array.isArray(db) ? db : db.docks || [];

  const index = docks.findIndex((item: any) => item.id === id);

  if (index === -1) {
    throw createError({
      statusCode: 404,
      statusMessage: "Data tidak ditemukan",
    });
  }

  docks[index] = { ...docks[index], ...body };

  if (Array.isArray(db)) {
    await tulisData(docks);
  } else {
    db.docks = docks;
    await tulisData(db);
  }

  return {
    sukses: true,
    pesan: "Data berhasil diperbarui",
    data: docks[index],
  };
});
