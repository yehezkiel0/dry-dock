import { bacaData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");
  const db = await bacaData();

  const docks = Array.isArray(db) ? db : db.docks || [];
  const item = docks.find((d: any) => d.id === id);

  if (!item) {
    throw createError({
      statusCode: 404,
      statusMessage: "Data tidak ditemukan",
    });
  }

  return {
    sukses: true,
    pesan: "Data ditemukan",
    data: item,
  };
});
