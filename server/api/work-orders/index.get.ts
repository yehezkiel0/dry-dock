import { bacaData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  try {
    const db = await bacaData();
    const data = Array.isArray(db) ? [] : db.workOrders || [];

    return {
      sukses: true,
      data: data,
    };
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Error fetching work orders",
    });
  }
});
