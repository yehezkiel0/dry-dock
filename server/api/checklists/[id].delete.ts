import { bacaData, tulisData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, "id"));

  const db = await bacaData();
  let checklists = Array.isArray(db) ? [] : db.checklists || [];

  const initialLength = checklists.length;
  checklists = checklists.filter((c: any) => c.id !== id);

  if (checklists.length === initialLength) {
    throw createError({
      statusCode: 404,
      statusMessage: "Checklist not found",
    });
  }

  if (!Array.isArray(db)) {
    db.checklists = checklists;
    await tulisData(db);
  }

  return { sukses: true, message: "Checklist deleted" };
});
