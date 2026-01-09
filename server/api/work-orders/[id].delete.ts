import { bacaData, tulisData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");

  const db = await bacaData();
  let workOrders = Array.isArray(db) ? [] : db.workOrders || [];

  const initialLength = workOrders.length;
  workOrders = workOrders.filter((w: any) => w.wo !== id);

  if (workOrders.length === initialLength) {
    throw createError({
      statusCode: 404,
      statusMessage: "Work Order not found",
    });
  }

  if (!Array.isArray(db)) {
    db.workOrders = workOrders;
    await tulisData(db);
  }

  return { sukses: true, message: "Work Order deleted" };
});
