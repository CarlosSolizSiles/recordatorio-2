import Surreal from "surrealdb";

export const db = new Surreal();

export async function connectDB() {
  await db.connect("http://127.0.0.1:8080/rpc", {
    namespace: "test",
    database: "alquiler",
    auth: {
      username: "root",
      password: "root",
    },
  });
}
