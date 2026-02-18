import Surreal from "surrealdb";

// Define la configuración de la base de datos
interface DbConfig {
  url: string;
  namespace: string;
  database: string;
}

const DEFAULT_CONFIG: DbConfig = {
  url: "http://127.0.0.1:8000/rpc",
  namespace: "test",
  database: "test",
};

// Función para obtener la conexión a la base de datos
export async function getDb(
  config: DbConfig = DEFAULT_CONFIG,
): Promise<Surreal> {
  const db = new Surreal();

  try {
    await db.connect(config.url);
    await db.use({ namespace: config.namespace, database: config.database });
    return db;
  } catch (err) {
    console.error(
      "Failed to connect to SurrealDB:",
      err instanceof Error ? err.message : String(err),
    );
    await db.close();
    throw err;
  }
}

// Función para crear la tabla y añadir un recordatorio de alquiler
export async function crearTablaYAgregarAlquiler() {
  const db = await getDb();

  try {
    // Crear la tabla si no existe
    await db.query(`
      CREATE TABLE IF NOT EXISTS alquileres (
        id UUID PRIMARY KEY,
        articulo STRING,
        precio DECIMAL,
        fecha DATE,
        duracion INT
      );
    `);

    // Insertar un recordatorio de alquiler
    const alquiler = {
      id: crypto.randomUUID(), // Generar un ID único (UUID)
      articulo: "Silla Ortopédica",
      precio: 15.5, // Precio en la moneda correspondiente
      fecha: new Date().toISOString().split("T")[0], // Fecha actual (formato YYYY-MM-DD)
      duracion: 7, // Duración en días
    };

    await db.query(
      `
      INSERT INTO alquileres (id, articulo, precio, fecha, duracion)
      VALUES ($id, $articulo, $precio, $fecha, $duracion);
    `,
      alquiler,
    );

    console.log("Alquiler agregado correctamente");
  } catch (err) {
    console.error("Error al crear tabla o insertar alquiler:", err);
  } finally {
    await db.close();
  }
}

// Llamada para crear la tabla e insertar el recordatorio
crearTablaYAgregarAlquiler();
