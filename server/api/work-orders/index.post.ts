import { bacaData, tulisData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const db = await bacaData();
  const workOrders = Array.isArray(db) ? [] : db.workOrders || [];

  const newWO = {
    wo: `WO-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)
      .toString()
      .padStart(3, "0")}`,
    ...body,
  };

  workOrders.push(newWO);

  if (!Array.isArray(db)) {
    db.workOrders = workOrders;
    await tulisData(db);
  }

  return { sukses: true, data: newWO };
});
