import { NextResponse } from "next/server";
import { db, connectDB } from "@/lib/surreal"; // Suponiendo que tienes tu instancia de conexión aquí

export async function GET(
  request: Request,
  { params }: { params: Promise<{ date?: string[] }> },
) {
  const dateParams = (await params).date || [];
  const [year, month, day] = dateParams;

  try {
    // 1. Construimos la base de la fecha según los parámetros recibidos
    // Queremos comparar contra el campo "expiration"
    let searchPattern = "";

    if (year && month && day) {
      // Búsqueda exacta: "2024-04-21"
      searchPattern = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    } else if (year && month) {
      // Búsqueda por mes: "2024-04"
      searchPattern = `${year}-${month.padStart(2, "0")}`;
    } else if (year) {
      // Búsqueda por año: "2024"
      searchPattern = year;
    }

    // 2. Ejecutamos la query en SurrealDB usando el operador CONTAINS o string::starts_with
    // Suponiendo que tu tabla se llama 'rentals'
    await connectDB();

    const result = await db.query(
      "SELECT * FROM rental WHERE string::starts_with(expiration, $pattern)",
      { pattern: searchPattern },
    );

    return NextResponse.json(result[0]);
  } catch (error) {
    return NextResponse.json(
      { error: `Error al consultar la DB ${error}` },
      { status: 500 },
    );
  }
}
