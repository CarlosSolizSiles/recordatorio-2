"use server";

import { db, connectDB } from "@/lib/surreal";

export async function createRental(formData: FormData) {
  await connectDB();

  const data = Object.fromEntries(formData.entries());
  const id = await db.create("rental", {
    id: data.id,
    name: data.name,
    lastname: data.lastname,
    category: data.category,
    subcategory: data.subcategory,
    expiration: data.expiration,
    contact1: data.contact1,
    contact2: data.contact2,
    note: data.note,
  });

  console.log(id, data);
}
