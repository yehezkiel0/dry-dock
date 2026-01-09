import { bacaData, tulisData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  const code = getRouterParam(event, "code");
  const body = await readBody(event);

  const db = await bacaData();
  const specs = Array.isArray(db) ? [] : db.specs || [];

  const index = specs.findIndex((s: any) => s.code === code);

  if (index === -1) {
    throw createError({ statusCode: 404, statusMessage: "Spec not found" });
  }

  specs[index] = { ...specs[index], ...body };

  if (!Array.isArray(db)) {
    db.specs = specs;
    await tulisData(db);
  }

  return { sukses: true, data: specs[index] };
});
