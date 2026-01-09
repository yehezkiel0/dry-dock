import { bacaData, tulisData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  const code = getRouterParam(event, "code");

  const db = await bacaData();
  let specs = Array.isArray(db) ? [] : db.specs || [];

  const initialLength = specs.length;
  specs = specs.filter((s: any) => s.code !== code);

  if (specs.length === initialLength) {
    throw createError({ statusCode: 404, statusMessage: "Spec not found" });
  }

  if (!Array.isArray(db)) {
    db.specs = specs;
    await tulisData(db);
  }

  return { sukses: true, message: "Spec deleted" };
});
