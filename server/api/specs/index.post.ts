import { bacaData, tulisData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  if (!body.code || !body.description) {
    throw createError({
      statusCode: 400,
      statusMessage: "Code and Description are required",
    });
  }

  const db = await bacaData();
  const specs = Array.isArray(db) ? [] : db.specs || [];

  if (specs.find((s: any) => s.code === body.code)) {
    throw createError({
      statusCode: 409,
      statusMessage: "Spec code already exists",
    });
  }

  specs.push(body);

  if (Array.isArray(db)) {
    // Migration fallback, though unlikely now
    await tulisData({ docks: db, specs, workOrders: [], checklists: [] });
  } else {
    db.specs = specs;
    await tulisData(db);
  }

  return { sukses: true, data: body };
});
