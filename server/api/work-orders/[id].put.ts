import { bacaData, tulisData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");
  const body = await readBody(event);

  const db = await bacaData();
  const workOrders = Array.isArray(db) ? [] : db.workOrders || [];

  const index = workOrders.findIndex((w: any) => w.wo === id);

  if (index === -1) {
    throw createError({
      statusCode: 404,
      statusMessage: "Work Order not found",
    });
  }

  workOrders[index] = { ...workOrders[index], ...body };

  if (!Array.isArray(db)) {
    db.workOrders = workOrders;
    await tulisData(db);
  }

  return { sukses: true, data: workOrders[index] };
});
