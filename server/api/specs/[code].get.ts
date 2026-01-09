import { bacaData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  const code = getRouterParam(event, "code");
  const db = await bacaData();
  const specs = Array.isArray(db) ? [] : db.specs || [];

  const item = specs.find((s: any) => s.code === code);

  if (!item) {
    throw createError({ statusCode: 404, statusMessage: "Spec not found" });
  }

  return { sukses: true, data: item };
});
