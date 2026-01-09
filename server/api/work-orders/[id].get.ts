import { bacaData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");
  const db = await bacaData();
  const workOrders = Array.isArray(db) ? [] : db.workOrders || [];

  const item = workOrders.find((w: any) => w.wo === id);

  if (!item) {
    throw createError({
      statusCode: 404,
      statusMessage: "Work Order not found",
    });
  }

  return { sukses: true, data: item };
});
