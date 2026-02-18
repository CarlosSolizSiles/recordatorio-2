"use server";
import { db, connectDB } from "@/lib/surreal";

const page = async () => {
  try {
    await connectDB();
    // Usamos select para evitar lidiar con el objeto de respuesta de .query()
    const rentals = await db.select("rental");
    return JSON.stringify(rentals);
  } catch (err) {
    console.error("Error al obtener rentas:", err);
    return [];
  }
};

export default page;
