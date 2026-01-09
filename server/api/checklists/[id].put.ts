import { bacaData, tulisData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, "id"));
  const body = await readBody(event);

  const db = await bacaData();
  const checklists = Array.isArray(db) ? [] : db.checklists || [];

  const index = checklists.findIndex((c: any) => c.id === id);

  if (index === -1) {
    throw createError({
      statusCode: 404,
      statusMessage: "Checklist not found",
    });
  }

  // Update fields
  const updatedChecklist = {
    ...checklists[index],
    ...body,
    itemsCount: body.items ? body.items.length : checklists[index].itemsCount,
    updated: "Just now",
  };

  checklists[index] = updatedChecklist;

  if (!Array.isArray(db)) {
    db.checklists = checklists;
    await tulisData(db);
  }

  return { sukses: true, data: checklists[index] };
});
