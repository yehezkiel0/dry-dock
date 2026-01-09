import { bacaData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, "id"));
  const db = await bacaData();
  const checklists = Array.isArray(db) ? [] : db.checklists || [];

  const item = checklists.find((c: any) => c.id === id);

  if (!item) {
    throw createError({
      statusCode: 404,
      statusMessage: "Checklist not found",
    });
  }

  return { sukses: true, data: item };
});
