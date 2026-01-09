import fs from "node:fs/promises";
import path from "node:path";

const lokasiFile = path.resolve(process.cwd(), "data.json");

export const bacaData = async () => {
  try {
    const dataMentah = await fs.readFile(lokasiFile, "utf-8");
    return JSON.parse(dataMentah);
  } catch (error) {
    console.error("Gagal membaca data:", error);
    return [];
  }
};

export const tulisData = async (data: any) => {
  try {
    await fs.writeFile(lokasiFile, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Gagal menyimpan data:", error);
    throw new Error("Gagal menyimpan perubahan data");
  }
};
