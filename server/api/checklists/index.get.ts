import { bacaData } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  try {
    const db = await bacaData();
    const data = Array.isArray(db) ? [] : db.checklists || [];

    return {
      sukses: true,
      data: data,
    };
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Error fetching checklists",
    });
  }
});
