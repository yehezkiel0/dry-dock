import { bacaData, tulisData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const db = await bacaData();
  const checklists = Array.isArray(db) ? [] : db.checklists || [];

  // Find max ID
  const maxId = checklists.reduce(
    (max: number, c: any) => Math.max(max, Number(c.id || 0)),
    0
  );

  const newChecklist = {
    id: maxId + 1,
    name: body.name || "Untitled Checklist",
    description: body.description || "",
    status: body.status || "Active",
    version: body.version || "1.0",
    items: body.items || [], // Array of { title, type }
    itemsCount: (body.items || []).length,
    updated: "Just now",
  };

  checklists.push(newChecklist);

  if (!Array.isArray(db)) {
    db.checklists = checklists;
    await tulisData(db);
  }

  return { sukses: true, data: newChecklist };
});
